"""Renew Blogger OAuth without overwriting existing credentials."""
import argparse
import json
import os
from pathlib import Path
import sys

from google_auth_oauthlib.flow import InstalledAppFlow
from google.auth.transport.requests import Request

ROOT = Path(__file__).resolve().parents[1]
SCOPES = ['https://www.googleapis.com/auth/blogger']


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Check setup without login.')
    args = parser.parse_args()
    try:
        config = json.loads((ROOT / 'scripts/client_secret.json').read_text(encoding='utf-8-sig'))
        installed = config.get('installed', {})
        if not installed.get('client_id') or not installed.get('client_secret'):
            raise ValueError('Desktop OAuth client required')
        if installed.get('auth_uri') != 'https://accounts.google.com/o/oauth2/auth':
            raise ValueError('Unexpected authorization endpoint')
        if installed.get('token_uri') != 'https://oauth2.googleapis.com/token':
            raise ValueError('Unexpected token endpoint')
        if args.check:
            print('Ready: Desktop OAuth client and required libraries are available.')
            return 0
        target = ROOT / '.local-preview/blogger-auth/pending-token.json'
        if target.exists():
            print('A pending token exists. Review it before renewing again.', file=sys.stderr)
            return 1
        flow = InstalledAppFlow.from_client_config(config, SCOPES)
        print('Sign in with the Google account that manages your Blogger blog.')
        credentials = flow.run_local_server(
            host='localhost', bind_addr='127.0.0.1', port=0,
            prompt='consent', access_type='offline', timeout_seconds=300,
            authorization_prompt_message='Opening Google sign-in in your default browser...',
            success_message='Authorization received. Return to PowerShell.')
        if not credentials.refresh_token:
            raise ValueError('Missing refresh token')
        credentials.refresh(Request())
        payload = credentials.to_json()
        target.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
        fd = os.open(target, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
        try:
            with os.fdopen(fd, 'w', encoding='utf-8') as output:
                output.write(payload)
        except BaseException:
            target.unlink(missing_ok=True)
            raise
        print('Success: new refresh token verified. Existing token was not changed.')
        print(f'Token file: {target}')
        print('Use this entire JSON file as the GitHub Actions secret BLOGGER_TOKEN.')
        return 0
    except KeyboardInterrupt:
        print('Cancelled. Existing token was not changed.', file=sys.stderr)
        return 1
    except Exception as exc:
        # OAuth errors can contain secrets. Print only the exception class.
        print(f'Authorization failed ({type(exc).__name__}). Check the client file, '
              'Google consent screen, account access, and network; then retry. '
              'No existing token was changed.', file=sys.stderr)
        return 1


if __name__ == '__main__':
    raise SystemExit(main())

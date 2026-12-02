---
blogger_page_id: '4460862406695464260'
blogger_page_url: https://blog.rhyzarca.com/p/claude-codex-harness-engineering-en.html
description: How Claude Code and Codex share an engineering contract, coordinate native
  workers through MCP, track work in a persistent graph, and manage cooperative write
  claims. Real incidents show how recovery works and what the acceptance evidence
  establishes.
lang: en
page_key: claude-codex-harness-engineering-en
title: 'Claude Code × OpenAI Codex: From a Shared Contract to a Recoverable Autonomous
  Engineering Workflow'
translation_of: '2348830972431582157'
translation_source_commit: ede1ad24a9e9373b214987c0dfd14e7e55e23509
---

![Claude Code and Codex use a shared contract to connect native execution, work state, and independent evidence](/assets/images/posts/2026-10-22-claude-codex-harness-engineering-auto-workflow_1.png)

*Figure 1. Cross-platform engineering depends on shared contracts, state, and evidence. Two models exchanging messages is only the starting point. All illustrations in this article are original technical diagrams and do not depict the platforms’ official architecture.*

> **TL;DR**
> Even when Claude Code and OpenAI Codex share a codebase, they still have to coordinate dispatch, versions, competing writes, and failure recovery. This article examines an engineering design running on Windows. A shared contract defines completion. One primary coordinator selects native workers and reaches the other platform through the Model Context Protocol (MCP). A persistent work graph, cooperative write claims, and independent verification carry results through to acceptance. The tests covered two product acceptance cases on Codex alone, a narrowly scoped, mutually exclusive Codex → Claude handoff, and closure of a repair in the production workspace root. Each result has a defined scope. Together they do not establish that arbitrary tasks spanning both platforms can be fully automated.

<nav data-rz-article="2348830972431582157" data-rz-lang="en" data-rz-title="Claude Code × OpenAI Codex: From a Shared Contract to a Recoverable Autonomous Engineering Workflow" aria-label="Article language" style="position:sticky;top:0;z-index:3;background:#fff;padding:.45rem .7rem;border:1px solid #d7e0df;border-radius:.4rem;width:fit-content;max-width:100%"><a hreflang="zh-TW" lang="zh-TW" href="https://blog.rhyzarca.com/2026/10/claude-code-openai-codex.html">繁體中文</a> · <strong lang="en" aria-current="true">English</strong></nav>

---

### 1. What a handoff reveals: If the code is written, why is the engineering work still open?

Consider a teaching example. Claude Code is changing a data import module while Codex prepares to add tests for it. Both coding agents can read the same repository and know their own assignments. Claude reports that implementation is complete. Codex tests the files it can read at that moment and gets a passing result. A few seconds later, the earlier worker process writes its final change to disk. Both agents may have reported in good faith, yet the passing test no longer establishes that the latest version is correct.

A tool timeout at the coordinator adds another complication. Did the previous writer fail to start, is it still running, or did it write the files and fail to return its result? Redispatch could duplicate side effects. Handing the work directly to the next writer could leave two processes changing the same files. Declaring failure could discard a finished artifact. This example illustrates a timing gap common to multi-agent engineering. It was not a product requirement in the tests below.

Addressing these gaps is the work of **harness engineering**: connecting model judgment to tools, state, resource coordination, verification, and recovery. A prompt can tell an agent to preserve another worker’s changes. Text alone cannot enforce mutual exclusion across processes. A chat log can record an intention to dispatch, but an acknowledgment from the native platform establishes that it actually accepted the work.

An **autonomous workflow (Auto Workflow)** therefore has a broader aim than generating code automatically. The user provides a goal, acceptance criteria, and authorization boundaries. The primary coordinator chooses the methods and carries implementation, testing, repair, and closure through to completion. **Goal-only acceptance testing** deliberately omits a human-specified role sequence or step-by-step script to see whether the system can make those engineering decisions itself.

Autonomy still operates within the user’s authorization. A user can authorize a feature change while retaining control of deployment, permissions, or destructive actions. The system must distinguish work it can continue now from work that requires a newly authorized entry point. Otherwise, it can easily mistake a permission denial for an invitation to retry under a different identity.

I’ll follow the contracts, dispatch, state, and write handoffs through the architecture, then examine how failures exposed the boundaries of each component’s responsibility. Finally, I’ll compare results from three dates to show when an autonomous workflow advances and when it stops. The historical observations run through October 19, 2026. The epistemic ledger at the end lists their sources and scope. Each teaching example identifies what it illustrates so that a conceptual interface can be distinguished from a built-in platform feature.

---

### 2. Dividing responsibility: One primary coordinator, two native execution platforms

The first cross-platform design question is who decides what happens next. Here a **PRIMARY coordinator** brings together the goal, work dependencies, changes in approach, and the decision to close. A **native worker** is a work instance actually launched through its platform’s role mechanism, with a record of tool execution. Each task has one active PRIMARY. Specialists can still work concurrently where dependencies and resources allow.

This arrangement prevents two decision-makers from both assuming they have authority to close. If a Claude worker discovers that a test needs to change, it returns its observations and recommendation. The PRIMARY decides whether to alter the work graph. The worker should not silently establish a second set of engineering goals. A common contract gives both sides a consistent definition of done, while each native platform retains its own tools, sessions, and capability limits.

![A single Codex PRIMARY connects to local workers, a persistent work graph, and a custom MCP bridge that launches a native Claude CLI worker](/assets/images/posts/2026-10-22-claude-codex-harness-engineering-auto-workflow_2.png)

*Figure 2. The direction tested here was Codex PRIMARY → custom MCP Native Transport → native Claude CLI worker. The graph stores engineering state and the transport handles execution. Write claims for shared artifacts and independent verification have separate owners. The diagram makes no claim that automated dispatch in the reverse direction was verified.*

These components hand work to one another. Each can attest to different facts:

<div markdown="1" style="overflow-x: auto;">
<div markdown="1" style="min-width: 720px;">

| Component | Facts or decisions it owns | Evidence it still needs |
| --- | --- | --- |
| PRIMARY coordinator | User goal, dependencies, choice of methods, and closure decision | Native execution results, valid authorization, and acceptance evidence for a fixed artifact |
| Native agents and skills | Domain judgment and methods for exploration, implementation, review, and testing | Evidence of actual launch, available tools, and executable capabilities |
| Persistent Graph Runtime | Nodes, revisions, completion criteria, and state transitions | Actual process identity, file side effects, and raw test results |
| Native Transport | Dispatch acceptance, native launch, output collection, and known terminal state | Whether the product meets requirements and whether other processes are still alive |
| File Claim Helper | Current write holder and loan/return state under the cooperative protocol | Whether the OS allows a write and whether the holder’s report matches the native record |
| Independent reviewer/tester | Whether a fixed candidate and the raw evidence support acceptance | Whether that candidate is the version ultimately delivered |

</div>
</div>

“Native” has a concrete meaning here. In the direction that passed cross-platform testing, Codex uses a project-built bridge to launch the Claude CLI. Claude’s native mechanism then runs the designated worker. Codex imitating Claude’s writing style or putting two role names in a prompt would not establish that execution had happened.

The user interface and the execution entry point also play different roles. A desktop application lets a human interact with the primary session. A command-line interface (CLI) can start another session with its own loading conditions. An MCP server is a process that exposes tools. A configuration file existing, a tool being visible to the primary session, the remote process actually starting, and an artifact passing acceptance are four distinct observations. Each needs its own acknowledgment rather than an inference from the previous agent.

---

### 3. Putting the shared contract into practice while keeping native roles

The contract gives both platforms a common interpretation of engineering terms. Does “implemented” include reading the artifact back? Which version must a successful test identify? Who decides whether to retry after a timeout? If Claude and Codex load different rules, information can still be lost at handoff even when their tools communicate.

This project gives common engineering principles a single entry point, then applies them through each platform’s settings. `AGENTS.md` can hold shared goals, change scope, acceptance rules, and recovery rules. Claude’s project entry point, `CLAUDE.md`, explicitly imports the applicable contract alongside Claude’s own role definitions. Codex relies on the instructions and project configuration it actually loads. The mere presence of `AGENTS.md` does not establish that Claude received all the common rules, nor can every open session be assumed to apply a configuration change immediately.

The following **teaching diagram assigns responsibilities to files and directories. It is not a complete, deployable copy of the project.** The generic name `task-state/` illustrates where persistent records can live. Each platform must confirm what it actually loaded.

<div markdown="1" style="overflow-x: auto;">

```text
workspace/
├── AGENTS.md              Shared engineering contract
├── CLAUDE.md              Claude entry point and contract imports
├── .claude/agents/        Claude native role definitions
├── .codex/config.toml     Codex project configuration
├── .codex/agents/         Codex project role definitions
├── .agents/skills/        Working knowledge loaded as needed
└── task-state/            Work graph, evidence index, and recovery data
```

</div>

Role files must follow the syntax of their platforms. Claude Code defines subagents in Markdown with YAML frontmatter. The following **minimal teaching example follows the documented format**. It is not a private production role file. The tool list limits the tools exposed to this role. It does not put every external process under the role’s control. [Claude Code subagent documentation](https://code.claude.com/docs/en/sub-agents)

<div markdown="1" style="overflow-x: auto;">

```markdown
---
name: candidate-reviewer
description: Review a fixed candidate and report verifiable findings.
tools: Read, Grep, Glob
---

Inspect the supplied candidate version and acceptance criteria.
Report findings with evidence. Do not implement changes.
```

</div>

According to the Codex documentation at the time of writing, a project can define custom roles in individual TOML files in `.codex/agents/`. This is also **a teaching example of the format**. The name and instructions were written for this article and do not reproduce a role file from the historical tests. It expresses a review responsibility. Instructing a role not to implement changes does not create a read-only execution sandbox. [Codex subagent documentation](https://learn.chatgpt.com/docs/agent-configuration/subagents)

<div markdown="1" style="overflow-x: auto;">

```toml
name = "candidate-reviewer"
description = "Inspect a fixed candidate and report evidence."
developer_instructions = """
Read the supplied candidate and acceptance criteria.
Report findings with evidence. Do not implement changes.
"""
```

</div>

How a platform loads roles can also change between versions. The official configuration reference still lists `agents.<name>.description` and `agents.<name>.config_file` for declaring a role and its associated file at the configuration level. Read that interface separately from the standalone role file format above. **A role’s shared responsibility can remain stable as the platform’s loading mechanism evolves.** Check the installed version and the tools actually available. One example configuration cannot stand as a deployment contract for all versions. [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference)

Skills provide reusable working knowledge. Roles divide specialist responsibilities. Neither should silently expand authorization. This is also why the root instructions should stay concise. On one engineering effort, each incident became another permanent instruction until the document loading limit itself became a problem. Keep the common, always-applicable contract short, load role details when needed, and retain historical incidents as traceable records.

How can this layer be verified? Checking that the files exist is insufficient. At a minimum, launch the role from an authorized native entry point, confirm that it receives the fixed input and uses the expected tools, and retain a result that can be checked. Only then does “Reviewer” identify a worker that actually ran.

---

### 4. Recording engineering facts in the graph: Log intent first, then bind it to an actual run

The greatest risk to state across sessions is treating a report as a fact about something that has happened. There is a gap between “ready to dispatch the builder” and “the native platform has accepted the builder.” There is another between “the builder has finished” and “tests have verified this version of the artifact.” The **Graph Runtime** records these distinctions durably so that the next session can resume from known facts without reconstructing progress from the entire chat.

A useful work graph stores more than node names. It records dependencies, the user’s acceptance criteria, intermediate checks derived by the coordinator, revisions to those criteria, input and artifact versions, references to native execution results, and questions that remain open when state is unknown. I use **acceptance criteria (AC)** throughout. Even a report marked PASS is insufficient for closure unless it identifies the AC revision and the candidate version it tested.

This **conceptual state diagram** illustrates event order. Its labels are not a verbatim list of every production runtime state:

<div markdown="1" style="overflow-x: auto;">

```text
PENDING
   | Record dispatch intent
   v
DISPATCHING
   | Native platform accepts the work and returns an execution reference
   v
RUNNING
   | Collect original results and a fixed artifact version
   v
HARVESTED
   | Verify independently against the effective AC
   v
VERIFIED
   | Required conditions hold and outstanding resources are accounted for
   v
CLOSED

Execution interrupted, outcome unclear -> UNKNOWN -> read-only reconciliation and controlled recovery
```

</div>

A control graph check on October 17, 2026, exposed a defect recorded as **F11**. A pre-dispatch checkpoint required the real worker identity and execution ID. It even required confirmation of file ownership before the worker had launched or requested a write claim. One task filled in an incorrect identity ahead of time. Another filled it in after launch. Neither followed the intended sequence.

The state machine was asking for information before it existed. Urging the model to fill out the form more carefully would leave the contradiction in place. The fix separates the events: store `dispatch_intent` first, record `launched` when the native tool accepts the work, and bind the real identity later if needed. The writer claims the resource only when it actually needs to write. **F11 was a work graph defect in how identity was bound and when. The two product features passed their own acceptance tests.**

Concurrent updates pose another risk. Suppose two processes both read revision 12. One adds an execution receipt and the other a test result. If each overwrites the whole graph, the second write may erase the first update. **Compare-and-swap (CAS)** requires each update to carry the expected revision. It accepts the update only if the current revision matches. If the revisions differ, the caller must reread and merge rather than blindly resubmitting the stale snapshot.

<div markdown="1" style="overflow-x: auto;">

```python
# Conceptual pseudocode. Function names are illustrative, not official or callable APIs.
graph = read_graph()
intent = append_event(
    "dispatch_intent", node=node, expected_revision=graph.revision
)

execution = launch_native_worker(scoped_input)
# execution.ref exists only after actual tool acceptance. Never guess it in advance.
latest = read_graph()
append_event(
    "launched", node=node, execution_ref=execution.ref,
    expected_revision=latest.revision
)

result = collect_original_result(execution.ref)
if result.is_unknown:
    record_unknown_for_reconciliation(node, execution.ref)
else:
    candidate = freeze_artifact_version(result)
    verify_against_ac(candidate, effective_ac_revision)
```

</div>

This sketch omits storage, error handling, and retries. It cannot establish full transactional guarantees. In particular, a crash can occur after a native worker starts but before `launched` is recorded. Reconciling that gap still requires the transport’s existing record and native acknowledgments. CAS prevents work graph updates from overwriting one another. It cannot guarantee exactly-once execution in an external process.

On October 18, 2026, **the project’s Core Contract C1–C7 was formally integrated into the runtime**. This was a milestone for the project, not an official Claude, Codex, or MCP standard. Three responsibilities still need to be distinguished: the graph manages record consistency, the platform supplies facts about execution, and an independent verifier checks the artifact. A PASS in a status field becomes traceable only when each party leaves evidence that can be checked.

---

### 5. MCP Native Transport: Making dispatch traceable and setting limits on retries

A graph can know which node should run next without having the ability to launch it on another platform. This project uses MCP to connect tools. With standard input/output (stdio) transport, the client starts an MCP server subprocess and the two exchange protocol messages over standard streams. The specification defines how to carry messages. It leaves the designation of the PRIMARY and the authority to modify files to the application. [MCP stdio specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio)

The project adds a **custom Native Transport** on top of that channel. The Codex coordinator calls its tools. The transport validates the dispatch data, saves a record, and launches a native Claude CLI worker through an authorized entry point. MCP’s protocol transport and the project’s native dispatch bridge sit at different layers. The bridge’s tool semantics come from the application design. MCP does not supply a built-in cross-platform agent with those semantics.

The bridge can be understood through the responsibilities below. **These tools belong to the project’s custom application interface. OpenAI and Anthropic do not supply them as a joint built-in API.**

<div markdown="1" style="overflow-x: auto;">
<div markdown="1" style="min-width: 720px;">

| Custom tool | Responsibility | What the result does not establish |
| --- | --- | --- |
| `dispatch` | Check the restricted scope, record dispatch intent, and attempt to launch a native worker | That the product is complete or has passed acceptance |
| `collect` | Collect the original output, artifacts, and terminal state for the same run | That every other subprocess has stopped |
| `status` | Return the known state supported by evidence | That a missing response means there were no side effects |
| `reconcile` | Resolve an earlier writer in an unknown state using evidence of termination, side effects, claim release, and review | That a timeout permits another writer to be dispatched unconditionally |

</div>
</div>

At a minimum, a dispatch package should identify the task and node, attempt number, assigned role, resources the worker may read and write, input version, and source of the applicable authorization. Binding input to a content hash prevents a reviewer assigned to review A from unknowingly reading a later B. Bind the native execution ID after acceptance. The coordinator cannot fill in a plausible-looking value beforehand.

Retries are where things get difficult. In the opening example, the Claude worker may have finished writing, even though `collect` never delivered its result to the coordinator. A tool timeout describes a failure to observe the outcome. It cannot establish that the external action never occurred. For the same attempt at the same node, consult the existing record. If the original result is unknown, first establish the process’s terminal state, side effects on artifacts, and status of its claim. Avoiding duplicate actions is the application’s responsibility even after the MCP connection is restored.

The transport therefore needs a narrow remit. It can report the known terminal state of a native run. It cannot appoint itself another planner, change the product AC, or extend authorization. Closure still depends on acceptance results for a fixed version, outstanding resources, and the user’s authorization. A working communication channel supplies just one piece of evidence.

---

### 6. File Write Claim: Coordinating a write window without an OS-enforced lock

Even with traceable dispatch and results, two workers can still modify a shared working tree simultaneously. A chat message saying “I’m about to write this file” is unreliable. It may arrive late or be invisible to another session. A **File Write Claim** uses a deterministic helper to manage write windows among cooperating participants.

It provides **cooperative mutual exclusion**. A participating writer must claim a resource before changing it. If a valid holder already exists, the helper refuses a second writer. It cannot intercept every editor, shell, third-party process, or write path that bypasses the helper. Its scope falls short of an OS-wide mandatory lock.

Several controls that are often conflated answer different questions:

<div markdown="1" style="overflow-x: auto;">
<div markdown="1" style="min-width: 720px;">

| Mechanism | Question it answers | Scope |
| --- | --- | --- |
| Access control list (ACL) | Does the OS permit this execution identity the requested access? | Determined by the actual token, object permissions, and OS semantics |
| Sandbox | Which paths, tools, or networks can this execution context reach? | Depends on the platform, tool, and execution entry point |
| Platform approval | Has this tool action received the approval the platform requires? | Neither contract text nor a claim automatically grants it |
| Guard/hook | Does this operation at an instrumented entry point comply with the rules? | Coverage and veto power depend on implementation and mode |
| File Claim Helper | Who currently holds the write window for this resource under the cooperative protocol? | Grants no OS permissions and cannot constrain every writer that bypasses it |

</div>
</div>

The table is not a universal order of execution. Several layers may restrict one write, and passing one tells us nothing conclusive about the others. A sandbox may still deny a write with a valid claim. A platform may permit a tool call even though the appropriate engineering claim is missing. If the helper runs under the worker’s own identity, its self-reported `holder` in the ledger is not independent authentication either. Check it against the native tool record.

A normal claim follows this lifecycle: **borrow → write → read back and fix the artifact version → formally return → confirm release → hand off to the next role**. This differs from **task ownership**. The PRIMARY or builder may remain responsible for the work for some time, but the claim should span only the window in which the resource must be modified. If a builder holds a claim while waiting for review, or a read-only reviewer must borrow write access, the coordination mechanism itself creates a blockage.

![Timeline showing Codex and Claude taking turns holding the shared file claim. The other party is denied while a claim is valid and can take over only after return.](/assets/images/posts/2026-10-22-claude-codex-harness-engineering-auto-workflow_3.png)

*Figure 3. Evidence of mutual exclusion requires a valid holding period, denial of the other party’s claim during that period, and matching content hashes before and after the denial. The single handoff sequence in the diagram illustrates the procedure. It is not a count of ledger events.*

The mutual exclusion test worked as follows. Codex first successfully claimed a shared resource. While that claim was valid, Claude tried to claim the same resource. The helper had to refuse and the shared file’s contents had to stay unchanged. Only after Codex formally returned the resource could Claude claim it. The roles then reversed: while Claude held the claim, Codex had to be refused. Once Claude returned it, Codex could claim it again, read it back, and formally return it.

The reason for denial matters. A `PermissionError`, a hook rejection, or a process timeout alone cannot count as a pass for cooperative mutual exclusion. An OS permission problem, for example, could prevent the operation from ever reaching the claim check. Acceptance requires cross-checking native tool results, the valid holding period, the Borrow/Return ledger, and content readback. Together they must establish that the claim was refused because the other party held it and that the refusal produced no write.

The scoped cross-platform final acceptance on October 18, 2026, checked **12 successful Borrow/Return pairs and their corresponding 24 ledger events**. These are counts of completed loans and returns. **They are neither 12 product tasks nor 24 conflicts or end-to-end tests.** Evidence of contention and handoff in the two directions establishes mutual exclusion. Counting ledger rows alone cannot.

---

### 7. Recovery lessons from four failures: Every layer needs a verifiable way out

#### 1. Path-based claims and hard links: Refuse new writes while allowing existing holders to return

A **fail-closed** system stops a risky action when the necessary conditions are missing. If every refusal lacks an authorized exit, however, it becomes **fail-stuck**. The protection stays in place, but normal work and recovery both come to a halt.

The project encountered this with **hard links** on Windows NTFS. One physical file can have several names, so a single path does not fully identify the resource. Refusing an ordinary borrow in that situation is an understandable precaution for a path-based helper. The problem was that the same restriction extended to formal returns and maintenance. A legitimate holder could not handle the multiple names left by a test. The rule could even block the ledger while it was partway through publishing an update.

The fix distinguished operations by their purpose. An ordinary borrow prevents new risk. A formal return resolves an existing holding. Controlled recovery handles a specific state where the operation has stopped, and read-only reconciliation supplies evidence for the decision. A recovery entry point still needs a defined object, preconditions, and a record of the action taken. A switch to ignore all checks would undermine those safeguards. The repair provides a way out of this particular failure. The test population does not cover all hard-link variants, so it cannot establish that this entire class of risk has disappeared.

#### 2. The contract permits a write and the OS still refuses: Check capability and preservation when repairing ACLs

In another part of the project, Codex could read the files it needed but could not write the ledger through the helper. Reading the governance documents alone might suggest a guard or role configuration had withheld permission. Inspection found that some older directories had NTFS permission inheritance disabled. The new restricted execution identity could not obtain the necessary access from their parent directories. This was a gap in actual capability. Additional prompts could not change the OS decision.

The repair also exposed a mismatch in how tools represented identities. Some restricted identities had a valid **security identifier (SID)** but no corresponding account name that could be resolved. If a maintenance tool insisted on converting the identifier to a name before calling an interface that required name resolution, it could fail before any permissions were changed. The OS recognizing an execution identity and a particular management interface being able to express it as an account name are separate preconditions. Diagnostics and repairs must use an identity representation their interfaces actually support.

File contents can remain unchanged while security attributes change. After one operation, the pattern of explicit and inherited permissions in some security descriptors differed from expectations. The team retained the failure record, performed a scoped restoration, and reconciled the affected scope against the baseline. **On the designated original snapshot population, 23,187/23,187 preservation checks passed.** This is a preservation result for that population. **It does not mean 23,187 objects were repaired**, nor does it establish the permanent correctness of ACLs across the machine.

The team subsequently applied a narrower grant limited to what was needed, then verified the original objective in the production workspace root through the tested entry points. The records refer to this permissions and cross-platform writing project as **H-2**. On October 19, 2026, the original engineering objective passed its scoped **F1–F5** acceptance and was closed. The history still records that **the original Stage1 failed and the old Stage2 driver was never run**. Achieving the goal later does not mean every stage of the old driver ran successfully. There was no reason to modify production permissions again just to turn an old workflow green. F1–F5 are the five acceptance identifiers for this project. Closure applies only to the designated production root and tested entry points.

#### 3. A guard sees a string and misses the side effect: Identify the actual write target

An early guard treated a protected path and a write verb appearing anywhere in the same command string as a risk signal. Reading a governance document and writing the analysis to an ordinary report could therefore be flagged as modifying the governance document. The reverse problem also arose: when a variable indirectly represented the real write target, simple string matching could miss it.

The guard was measuring the wrong thing. It needs to identify which operation affects which actual target and retain restrictions where that cannot be determined. Adding more exception strings only buries the same error under a longer rule. Even improved parsing sees only the entry points that are instrumented. The event lifecycle in the official hook documentation is a starting point for understanding this scope. It cannot establish that a custom guard has the same enforcement power. [Claude Code Hooks reference](https://code.claude.com/docs/en/hooks)

Later in the project, the Codex side used a custom **advisory-only** guard for a time. It returned warnings without directly vetoing tool requests. Hard limits in that period were enforced independently by the platform sandbox, platform approval, and OS ACLs. The File Claim continued to coordinate writers within the cooperative protocol. The distinction between modes matters. Drawing every hook from every phase as an all-powerful firewall would erase it.

#### 4. When heartbeat proofs take over: Let processes handle deterministic timing

To prove workers on both sides were “still alive,” an early design required them to produce fresh proof files every few seconds. A tight freshness deadline determined whether work could continue. In effect, a reasoning turn of a **large language model (LLM)** was being used as a real-time clock. Reasoning, tool calls, context management, and disk operations have no guarantee of completing within a few seconds.

The verification itself created more files, borrow/return transactions, and timeout problems, obscuring the intended test of shared-file mutual exclusion. The repair simplified the architecture. A deterministic helper and processes that held resources briefly handled mutual exclusion. Native records and the formal ledger supplied outcome evidence. The LLM launched operations, exercised judgment, and collected results. Completion criteria should measure the target property directly instead of repeatedly asking a model to prove it is still proving something.

These four failures point to the same recovery principle. When a worker is `UNKNOWN`, an expired **time to live (TTL)**, a missing heartbeat, or a missing receipt does not establish that it has stopped. Read-only investigation and independent work may continue. Dependent writes must wait for evidence about termination, side effects, claim release, and any necessary review. **UNKNOWN is an engineering state to preserve and reconcile. Rewriting it as FAIL and immediately dispatching a replacement merely to keep moving would lose essential information.**

---

### 8. Match acceptance to the right population: Three dates answer three questions

The designs and incidents explain the mechanisms. What did the tests actually establish? A state machine test, a native worker launch, mutual exclusion on a shared file, product functionality, and preservation of permissions are different acceptance questions. A count of passing checks can easily overstate the evidence if it omits versions, entry points, the population tested, and the scope of the verdict.

<div markdown="1" style="overflow-x: auto;">
<div markdown="1" style="min-width: 840px;">

| Date | Scope tested | Scoped acceptance result | Limit of the result |
| --- | --- | --- | --- |
| <strong style="white-space: nowrap;">2026-10-17</strong> | Two ordinary goal-only tasks on Codex alone | CSV **6/6**, Queue **8/8**. Independent outer-layer functional checks passed. During the observation window, the user supplied neither a further method script nor step-by-step CONTINUE messages. | No remote Native Transport was used. F11 independently identified an identity and timing defect in the work graph. |
| <strong style="white-space: nowrap;">2026-10-18</strong> | Formal integration of Core Contract C1–C7 and scoped cooperation from Codex PRIMARY → native Claude worker | The project’s custom MCP Native Transport launched a native Claude CLI worker. Together with the Codex side it completed the specified mutual exclusion, return, handoff, and independent review. | Reverse coordination was not established. Nor were all tests cross-platform end-to-end product tests. |
| <strong style="white-space: nowrap;">2026-10-19</strong> | The original H-2 engineering objective, tested in the designated production workspace root and through the tested entry points | Following a scoped repair, F1–F5 passed and the objective was closed. Preservation checks against the designated original snapshot population passed **23,187/23,187**. | The original Stage1 failure and the fact that the old Stage2 driver was not run remain part of the record. Testing did not cover every sandbox context. |

</div>
</div>

October 17 shows why acceptance needs layers. The product functionality passed on two ordinary development tasks, supporting those two requirements under the tested conditions. The subsequent F11 failure showed that the control graph still had a gap in recording actual dispatch. Calling both outcomes a product failure would discard valid results. Keeping only the functional PASS would conceal a problem with recovery and auditability.

On October 18, the direction of coordination must be distinguished from the direction of resource contention. With the same Codex PRIMARY in charge, the Codex and Claude writers could take turns claiming the resource and demonstrate that each was refused while the other held a valid claim. That establishes nothing about Claude acting as PRIMARY and automatically dispatching a Codex worker. **Swapping writers and moving the primary coordinator to the other platform are different capabilities.**

For October 19, distinguish closure of the original objective from the history of the old repair procedure. A later authorized repair and retest could provide the capability the original goal needed. Earlier failures, steps that never ran, and the subsequent alternative path still belong in the record. This chain of events tells future maintainers why permissions were changed and which evidence applies only to the original snapshot population.

The results do not yet establish **reverse automatic dispatch from a Claude PRIMARY → Codex worker, end-to-end closure of arbitrary cross-platform goal-only product tasks, coverage of every sandbox execution context, or sustained operation and recovery across different kinds of prolonged interruption**. Each needs its own test design and evidence. The completed, scoped tests do not extend to those cases automatically.

---

### 9. When should an Auto Workflow stop? Delivering the user’s goal without endless self-repair

When a human writes a complete dispatch script, specifies every role and step, and tells the agent what to do next, a successful outcome primarily shows that the external orchestration works. Goal-only acceptance deliberately removes those method instructions. This allows an observer to see whether the PRIMARY can identify dependencies, select roles, collect evidence, and repair recoverable problems within its authorization.

The two ordinary Codex tasks on October 17 supplied one bounded observation. The CSV and Queue functionality passed acceptance, and the user did not have to send step-by-step CONTINUE messages during the observation window. Yet the same round of engineering exposed another failure mode for an autonomous workflow: **it may know how to keep going without knowing when it has done enough to stop.**

The records show that the two product tasks together took about 41 minutes. The harness then spent roughly another 2 hours and 44 minutes verifying itself before encountering a platform safety refusal. Those times describe this run and are not general performance benchmarks. They reveal how the definition of done drifted. If every new finding becomes a component that must be fixed before delivery, the task expands from delivering a product to maintaining its controller indefinitely.

The remedy is to distinguish **user acceptance criteria (User AC)** from **coordinator-derived criteria (Derived AC)**. User AC describe the outcome the user actually requires. The coordinator cannot drop them for convenience. Derived AC are intermediate checks proposed to achieve that outcome. If evidence shows a derived criterion is too strict, measures the wrong property, or has been replaced by a smaller equivalent method, the coordinator may document the reason, revise the criterion, and obtain any necessary independent review. The revision belongs in the work graph. Quietly lowering the bar after the fact would invalidate acceptance.

For example, testing a fixed candidate version directly supports product correctness. Inconvenient tooling is no reason to skip it. A requirement that the LLM itself refresh a proof every few seconds warrants review if it fails to measure mutual exclusion. The coordinator must explain how the alternative preserves the necessary property and confirm that with test evidence. Citing efficiency alone is insufficient grounds to drop the check.

Putting the components back into the working system gives the following autonomous loop. This **conceptual illustration assigns responsibilities and decisions**. A particular task need not use every role, and the diagram does not claim that arbitrary cross-platform product tasks have been verified:

<div markdown="1" style="overflow-x: auto;">

```text
User goal, required inputs, User AC, and authorization boundaries
                              |
                              v
PRIMARY identifies dependencies and risks, builds work graph and Derived AC
                              |
                              v
Select roles and entry points, record intent, obtain native acknowledgments
                              |
                              v
Worker implements under a write claim, reads back artifacts, returns resources
                              |
                              v
Reviewer / Tester submits evidence for the fixed candidate and effective AC
                              |
          +-------------------+------------------------+
          |                   |                        |
          v                   v                        v
   Conditions met       Recoverable defect      State unclear or beyond authority
   Tidy up and close    Revise method and       Preserve UNKNOWN / await an
                        verify again            authorized entry point
```

</div>

The return to implementation is the part most easily overlooked. If a tester finds a defect, the PRIMARY first determines whether it concerns a product requirement, the test environment, or a control record, then decides which node to repair. A repair changes the artifact, so the previous version’s PASS cannot simply carry over. New verification must bind to the new candidate and the effective criteria. The graph must keep the previous failure and method revision as well as the latest success so that anyone resuming the work can see why it ran again.

Closure calls for the converse judgment. Appropriate evidence supports the necessary conditions. Write claims have been formally returned. An earlier worker with an unknown outcome no longer blocks related work, and outstanding items have not been disguised as successes. At that point, deliver the result and its limits. Merely being able to think of another improvement does not make it a new goal of the current project. This distinguishes an Auto Workflow from a script that retries forever.

Teams building similar systems can start with a small end-to-end loop and expand it gradually. Define the goal and authorization. Get each platform’s native roles to work with fixed inputs. Then use real processes to verify borrow, refusal, return, and abnormal exit for a shared resource. Next add a persistent work graph that records only facts that have occurred. Finally connect the cross-platform transport in one direction and verify that an earlier worker with an unknown outcome does not trigger blind redispatch.

Once there is evidence for these foundations, run goal-only acceptance on ordinary product requirements and check product AC, control graph integrity, human intervention in the choice of methods, and outstanding resources together. Roles are specialist capabilities to draw on as needed. Each task need not traverse them all. Reverse coordination and additional concurrent work deserve separate verification once the first direction is reliable. Adding complexity this way makes it possible to tell which problem each layer solves.

---

### Conclusion: Autonomous engineering must also be able to explain how it recovers and closes

Cross-platform collaboration between Claude Code and Codex depends on connecting intent, execution, state, resources, and evidence in a chain that can be checked. The common contract gives both sides the same definition of done. Native workers perform the actual work. MCP Native Transport handles acceptance and collection. The Graph Runtime keeps versioned engineering facts. File Write Claims coordinate cooperating writers. The platform and OS each enforce their own capability limits. Independent verification ties a success claim back to a fixed artifact.

When those responsibilities are clear, humans can step back from routine, step-by-step dispatch while retaining authority and ultimate responsibility. The system can preserve a gap when the outcome is unknown and reconcile it through an authorized process. At a permission boundary, it can identify the entry point required. When the criteria are met, it can stop expanding the work and deliver.

Judge this architecture by whether it fulfills a real requirement within an explicit scope, leaves independently verifiable evidence, and preserves the causal history of failures and revisions. Models, tools, and platforms will continue to change. Engineering can carry forward when the next person or agent can still answer four questions: What was done? Why was it done that way? How far does the evidence reach? And where should work resume after the next interruption?

---

### 🔗 Context and further reading

I consulted these official documents while writing to check the public interfaces. The illustrative role configurations, conceptual states, and pseudocode must be adapted to the version in use. They do not provide a complete deployment or security implementation.

- [Claude Code: Create custom subagents](https://code.claude.com/docs/en/sub-agents) covers native role files, tool scope, and loading behavior.
- [Claude Code: Hooks reference](https://code.claude.com/docs/en/hooks) covers event entry points, inputs and outputs, and the decision lifecycle.
- [Codex: Subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) covers native subagents, custom TOML roles, and inherited execution restrictions.
- [Codex: Configuration Reference](https://learn.chatgpt.com/docs/config-file/config-reference) describes project settings, role configuration, and MCP server setup.
- [MCP: Transport overview](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports) distinguishes protocol transport responsibilities from application semantics.
- [MCP: stdio transport](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio) specifies how to carry messages over a subprocess’s standard streams.

Two related essays on this site offer additional context. “The Digital Tower of Babel” discusses sources, failures, and paths to reconstruction. “When AGI Is Destined to Become a Cognitive Giant” examines the distinction between proposing and deciding:

- [The Digital Tower of Babel: When AGI Becomes Civilization’s Only Translator, How Can Rhyzarca Preserve Human Understanding?](https://blog.rhyzarca.com/p/digital-babel-sovereign-continuity-en.html)
- [When AGI Is Destined to Become a Cognitive Giant and People Gradually Leave the Workforce, What Kind of Intelligence Will Society Need?](https://blog.rhyzarca.com/p/agi-and-human-governance-en.html)

---

### 🏛️ Epistemic Ledger Entry: #0009

- **Timestamp:** `2026-10-22T02:54:40+08:00`
- **Claim:** Cross-platform autonomous engineering requires distinct responsibilities for shared contracts, native execution, persistent state, cooperative write coordination, and independent verification. Explicit versions and recovery evidence connect them. Tool success, product success, and control graph correctness must be evaluated separately. Closure must preserve the history of previous failures and work that never ran.
- **Epistemic State:** `High Conviction (Architecture Principle) / Limited Empirical Validation`
- **Evidence Scope:** Acceptance figures come from compiled engineering case records for 2026-10-17 through 2026-10-19. The private tests were not rerun for this article. The results cover CSV 6/6 and Queue 8/8 on Codex alone, a scoped mutually exclusive handoff from Codex PRIMARY → native Claude worker, and H-2 passing F1–F5 in the tested production workspace root and through the tested entry points. The 12 Borrow/Return pairs, 24 events, and 23,187/23,187 preservation checks each describe only their designated population. The official documentation was used to check public interfaces. It does not independently substantiate the private test results.
- **Dependencies:** Valid authorization and a contract actually loaded by the platform. Native tool acknowledgments. Fixed artifacts and effective AC revisions. Cooperating writers that follow the claim protocol. Independent review. A defined execution context.
- **Revision Trigger:** Add a revision to the stated scope if new evidence emerges for reverse coordination, additional cross-platform product requirements, different sandboxes, or prolonged interruptions. A counterexample involving a write that bypasses the protocol or the handling of an earlier worker with an unknown outcome also requires reexamining the current collaboration guarantees.
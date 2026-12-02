---
blogger_page_id: '1038612441521002774'
blogger_page_url: https://blog.rhyzarca.com/p/human-ai-mutual-growth-en.html
description: How can a set of scattered quotations become an exercise in solving a
  problem together? Follow a person and an AI as they find data, connect tools, and
  hand work across platforms without losing what they have learned.
lang: en
page_key: human-ai-mutual-growth-en
title: 'Starting from the Unknown: How AI Organizes Expertise, Extends Its Tools,
  and Works Out Requirements with People'
translation_of: '4612228034531880686'
translation_source_commit: ede1ad24a9e9373b214987c0dfd14e7e55e23509
---

![Original cover illustration tracing a vague intention through AI agents, tool research, and accumulated knowledge to a verifiable result](/assets/images/posts/2026-11-06-from-unknown-to-human-ai-mutual-growth_1.svg)

*Figure 1. A person describes a problem. The AI helps find information, tools, and ways to work together. As each piece of work is completed, the process and its evidence are preserved. This original concept illustration does not depict an official platform architecture.*

> **TL;DR**  
> You can ask for help with a technical problem before you know how to solve it. Starting with scattered supplier quotes, AI can help you find the data, connect tools, and seek help across platforms. What you do, choose, and report back helps the AI see the problem as it plays out at work.
>
> Each time you finish part of the job, both of you learn something. Recording that knowledge and experience gives the next AI a place to pick up.
>
> *The procurement example is a fictional teaching scenario. Checking its synthetic figures does not constitute a test of the complete system.*

<nav data-rz-article="4612228034531880686" data-rz-lang="en" data-rz-title="Starting from the Unknown: How AI Organizes Expertise, Extends Its Tools, and Works Out Requirements with People" aria-label="Article language" style="position:sticky;top:0;z-index:3;background:#fff;padding:.45rem .7rem;border:1px solid #d7e0df;border-radius:.4rem;width:fit-content;max-width:100%"><a hreflang="zh-TW" lang="zh-TW" href="https://blog.rhyzarca.com/2026/11/human-ai-mutual-growth.html">繁體中文</a> · <strong lang="en" aria-current="true">English</strong></nav>

---

### 1. If the AI knows more about programming than the student, why does the student need to know the answer first?

A student who has just finished a Vibe Coding course is trying to add a feature to a website by describing it to an AI in everyday language. Everything goes smoothly until the AI asks, “Please provide the path to the source file that stores member data.” The student stares at the screen. “If I knew which folder the file was in, would I need to ask you?” The conversation stalls.

That is the problem. If an AI can search a project, read its code, and even understand its database design, why should the person with the least technical knowledge have to pass a quiz first?

In traditional software development, people with technical expertise would usually study the requirements, divide up the work, and hand it to the team. Many people still approach Vibe Coding the same way. Before the AI can proceed, someone has to know which file to change, which tool to use, and which command to run.

Yet an AI can already do far more than answer from what the model remembers. With the appropriate permissions it can consult websites, search code on GitHub, read a database, or find what it needs through APIs, MCP, Skills, and knowledge bases. When a tool falls short, it can research alternatives and even turn a series of operations into a tool ready to use next time.

**A user who does not know the answer and information that cannot be obtained are two different things.**

If an AI has authorized access to a project, it should explore first. If it lacks access, it should specify which permission or data is missing and finish the work it can still do. Asking the user to guess where a file lives cannot be its only solution. Autonomy does not justify bypassing permissions, either.

My question goes beyond more sophisticated prompt engineering. **Can a person and an AI both start from the unknown and use the work itself to gain knowledge, clarify requirements, and build their capabilities?**


#### Can't find the file? Start by finding a way forward

Suppose the student really does not know where member data lives. In a mature collaboration, the AI could say, “You don't have to know where the code is. Let's see what access we have. Have you authorized me to read the project? If so, I'll start with a read-only search. Otherwise, I can walk you through opening the project folder and taking a screenshot of the directory with sensitive information left out, or write instructions you can give a coding agent with file access.”

The student need only carry out the steps within reach. Seeing the modules the AI identifies helps the student learn how the system fits together. The student's actions, in turn, give the AI clues about an environment it could not see before. **Instead of one side setting a question for the other to answer, they create a way to reach the answer together.**

I am less interested in hearing how powerful AI is than in what it does when it gets stuck. Can it tell the user what to do next? When the user tries it and brings back the result, can it pick up there without asking everything all over again?

---

### 2. Zhao Kuo and an army of AI specialists: How the distribution of capabilities changes

A familiar situation at work is a manager who has never visited the site drawing up detailed specifications. The people doing the job know the instructions will not work, yet they have to follow them. It brings to mind Zhao Kuo, the figure associated with the Chinese expression “discussing warfare on paper.”

Armchair strategy fails for reasons beyond the commander's intelligence. The commander has lost touch with the information, experience, and ability to act at the front line.

But suppose each unit is an AI agent with broad specialist knowledge, able to read external sources, obtain tools, and consult other experts. The commander's job could change.

People would no longer need to teach every AI how to carry out every technical detail. They would provide goals, real-world context, limits on time and cost, trade-offs in values, and risks they could not accept. The AI would find methods, organize the work, and verify the results.

It is particularly important that the agent carrying out the work can challenge a plan handed down to it. If its research turns up a more mature, ready-made tool, or testing disproves an assumption, it should be able to report, “The original plan is no longer our best option.”

Of course, AI can misread data or choose the wrong tool. Two agents can even misunderstand each other. That calls for tests, access controls, records, and a way to recover when necessary. The possibility of AI error is hardly a reason to hand all the technical homework back to someone who does not program.

**Table 1. How do traditional development and AI collaboration divide up the work?**

| Traditional division of labor | AI-native division of labor |
| --- | --- |
| People propose a complete solution first | People can start with a rough intention |
| People research the technology and assign roles | AI seeks out knowledge and organizes agents as needs emerge |
| When existing tools fall short, the team waits for an expert | AI researches available solutions, adapts integrations, and develops tools when necessary |
| Development begins once the specification is fixed | Research and prototypes can change the specification |
| Changing personnel or tools often requires a fresh handoff | Work resumes from preserved knowledge, task progress, and tool records |
| The project closes when the product is finished | A product can be finished while knowledge and capabilities continue to accumulate |

OpenAI's article on [Harness Engineering](https://openai.com/index/harness-engineering/) discusses how people steer while agents execute, and how engineering knowledge can remain in a repository. I want to go back one step further. **What if the people involved are still working out what they want?**


#### Working out the next step together

In the division of labor I describe here, an AI that leads the technical research still needs the person to do more than click “Approve.” People may understand what makes a task painful without knowing its technical name. The AI might know which tools to try, yet it cannot see the interface in front of the user, access data it lacks permission to read, or choose the price the person is prepared to pay.

Good collaboration, in my view, needs a back-and-forth. The AI lays out approaches to try and shows the user what to do. The person brings back screenshots, results, and details about how the job actually works, pointing out what seems wrong. The AI adjusts and records what it learns.

Next time something similar happens, the person knows more about what to look for and how to choose. The AI can build on its earlier research.

**Table 2. What can each side do when it encounters an unknown?**

| What they discover | What the AI should offer | What the person does | What both gain |
| --- | --- | --- | --- |
| The location of the data is unknown | Search options, tool connections, and guidance on taking screenshots | Grants access, takes action, or shares a de-identified screenshot | The person learns how to reach the data. The AI learns the environment's structure |
| The choice of technology is unclear | Comparisons of mature options and prototypes | Chooses according to purpose, cost, and working habits | The person understands the trade-offs. The AI updates its understanding of requirements |
| The AI lacks a capability | Research into MCP, APIs, or other agents | Approves installation and shares necessary test results | The person learns to use the tool. The AI builds a verifiable skill |
| The system's result is wrong | An explanation of the calculation, the cause of the error, and a proposed fix | Identifies what conflicts with actual practice and verifies the correction | The person understands the basis for the judgment. The AI records debugging experience |

---

### 3. The first domino: A vague request about procurement

The following is a **synthetic teaching case**. The dialogue, tool choices, and task progression illustrate a method through an imagined scenario. They do not report a completed cross-platform product test. The prices and quantities used later can be checked independently. That distinction matters.

The user says:

> “Every time my manager asks which supplier we should buy from, it takes me ages to find the information and check the quotes. I don't know how to improve it. Can you help?”

The user has not asked for a website, an app, or a database. Even the question of whether to develop a system in-house is still open.

There is no need to start by asking how many database tables to create. In practice, supplier A might send a PDF, supplier B an Excel file, and supplier C a photo of a quote over LINE. Some prices include tax, others exclude it. Shipping may be extra, and units may be individual items, boxes, or dozens. These details need sorting out before anyone can say which supplier is cheaper.

The AI can first research existing services and common practices, then offer three options in terms the user can understand:

**Table 3. Where could the procurement work start?**

| Option | What the AI proposes delivering | Main trade-off |
| --- | --- | --- |
| A. Organize data automatically | Bring Excel files, PDFs, and attachments together | Saves data-entry time, but the user still compares the quotes |
| B. Compare quotes | Standardize specifications, units, costs, and lead times | The comparison rules need confirmation |
| C. Support procurement decisions | Include more conditions and give traceable reasons | Requirements and verification take more effort |

After seeing an illustration, the user says, “Let's start with B, but I'd like to know why the AI recommends a particular supplier. We don't need automatic ordering.”

Only now does a clear requirement emerge: **build a quote comparison tool that lets people trace the basis of a comparison, with payments and order placement outside its scope.**

The AI's contribution here goes beyond writing a specification. Through research, choices, and illustrations, it helps someone who initially lacks specialist knowledge discover what they actually want.

> **In traditional development, requirements are the starting point. In AI-native collaboration, they can also be a result of exploration.**

That decision deserves a record: the initial problem, why the user chose B over A, and why C could wait. An AI taking over a few days later should find more than the words “choose B” and have to guess at the thinking behind them.


#### Seeing the screen helps people articulate what they need

Alongside the list of A, B, and C, the AI should help a procurement worker who does not program **see the differences among the three options**. It might generate simplified mock-ups or start with a sample table using fictional suppliers. A organizes the documents, B compares the figures, and C also explains the recommendation. Without learning a front-end framework, the user can say, “This screen helps me,” or “What I really want to save is the time it takes to verify the price when my manager asks a follow-up.”

Now imagine the procurement worker adding, “My manager often sends me a message out of the blue on LINE asking for a quote, and when I'm out I can only reply on my phone. Then comes ‘Where did that number come from?’ So I need to be able to open the original quote directly.”

At this point the AI should revisit its desktop-oriented interface and add two conditions to verify: whether the figures are legible on a phone, and whether the user can go straight to the source quote. **One remark from someone doing the job can change the direction of an otherwise reasonable design.**

The user can look at the screen and say, “On my phone, I can't see the numbers that matter.” That gives the AI a direction for revision without the user knowing how to write a front end. The person gradually understands what they want, and the AI gradually learns how the work actually happens.

---

### 4. The second domino: When no one knows where the data is, let the AI look first

The user adds, “Some quotes might be on Google Drive. There are email attachments, PDFs, and spreadsheets from colleagues, too. I really don't know where they are.”

Not knowing the path is hardly a reason to hand the entire task back to the user.

The AI can record the question as “U-001: Where is the quote data?” The coordinating agent (the Coordinator) takes stock of available tools and permissions. A data discovery agent then searches Drive, email attachments, project folders, or other APIs within that scope. Search results need sources. A filename that resembles a quote is insufficient evidence that it is the right document.

When access is missing, the AI should say exactly what that means: “I can search Drive but can't read company email. You can authorize read-only email search or upload a few de-identified samples first.” That gives the user a way forward without asking for a complete file path they do not know.

**Table 4. How do you track the question “Where are the quotes?”**

| U-001 field | Details |
| --- | --- |
| Known | The user needs to compare supplier quotes |
| Unknown | Document locations, formats, versions, and available permissions |
| Available ways to explore | Cloud search, email queries, MCP/APIs, file indexes |
| Work that can proceed | Prototyping with synthetic data, defining data fields, sketching the screen |
| Blocked work | Production imports and checking accuracy against actual sources |
| Evidence needed to close the question | Identification of the original, source, authorization, read result, and version |

**An unknown can start as an open question assigned to a person or AI that can investigate. There is then somewhere to record both what turns up and what is still missing.**

Without real quotes, production imports cannot be tested. Sample data can still support work on the comparison screen and its fields. Keep track of what can proceed and what has to wait for the data.


#### Can't find the quotes? Four routes to try

When someone says, “I don't know where the files are,” a vague suggestion is little help. The AI should first report **the tools it can actually use**, then describe the routes available on the current platform so the user can start with the easiest one.

**Route A: An MCP or cloud service is connected.** The AI can say, “If you've connected Google Drive or email, I'll search the authorized data for quotes, supplier names, PDFs, and spreadsheet fields. You only need to confirm which result is the version you use.” If the service is not connected, it should point to the platform's official connection interface, explain the permissions, and guide the user through the screens. **The user completes sign-in and grants access personally.** The AI should then retest what it can read. Connecting MCP does not automatically confer access to every service.

**Route B: The data lives on a signed-in website or company portal.** If the current AI client supports a trusted Chrome extension or browser interaction tool, the AI can help the user open the list of quotes and confirm which tab it may operate, then navigate or read the screen as authorized. The [official instructions for Claude Code with Chrome](https://code.claude.com/docs/en/chrome), for example, describe how a browser extension can assist with interaction and testing in supported environments. Sign-in and verification screens may still require a person. **The platform, version, and permissions determine this capability. A chat window cannot necessarily see the user's Chrome session.**

**Route C: No connection tool is available.** The AI should give direct instructions: “Open the page where you normally look at supplier quotes. A screenshot showing the left navigation and filename list is enough. First cover names, email addresses, quoted amounts, and anything else you don't need to share. If that screenshot isn't enough, I'll ask only for the next view I need.” The user shares the redacted screenshot. The AI helps identify the module, the next button to click, and possible sources of data. If needed, the user can upload a de-identified sample they are authorized to share. **A screenshot is a clue the user has chosen to provide. It grants no permission for further actions.**

**Route D: Another AI has the appropriate tools.** If the current conversation cannot access local files or Chrome, the AI should spare the user the work of figuring out how to switch tools. It can generate **a complete handoff instruction that another AI with the necessary capabilities can act on directly**. For example:

> Your task is a read-only inventory of quote sources. The user does not know the file paths. Search the project or cloud sources authorized for this task for quote PDFs, spreadsheets, and data import settings. Do not modify, upload, or delete originals or ask the user to paste credentials. Report candidate paths or resource identifiers, the evidence for each source, what you actually succeeded in reading, permissions still missing, and a suggested next step. If you lack access, give the user the smallest practical action they can take. Do not guess the result.

The AI should tell the user, “Give this to Claude, Codex, or another agent with the appropriate tools. When it finishes, paste the results here and I'll continue from its receipt.” When automated cross-platform transfer is unavailable, the person acts as **a deliberate bridge for the handoff**, without having to master its technical details.

The four routes can vary with the environment. **Use existing capabilities first, establish authorized access with the least human effort required, and attach the findings to the same unknown, U-001.** The person learns a way to retrieve data. The AI gains knowledge about an environment that was previously closed to it.

---

### 5. The third domino: The AI may be missing a tool, not an answer

The data discovery agent finds the documents, but some PDFs contain scanned images and their text is only partly readable. Another document mixes units such as “per box,” “per item,” and “per batch.”

At this point, the user might once have received nothing more than “Install OCR, convert the PDFs to Excel, then send them to me.” That leaves the original problem squarely in their hands.

The AI can do some homework first. It can investigate PDF parsers, OCR services, Google Document AI, document-understanding models, and ready-to-use GitHub projects, Skills, and MCP tools. It can compare reading accuracy, whether data leaves the organization, cost, and ease of maintenance.

Try a promising tool on a test document. If it falls short, adapt the integration and implement missing functions only when necessary. **An untested tool is a candidate. Its reliability has yet to be established.**

~~~text
Need to process scanned quotes
        ↓
Check existing capabilities and the tool library
        ↓
Research external tools, official APIs, and open-source options
        ↓
Verify with clear, blurry, and differently laid-out documents
        ├── Works → Save version, limits, tests, and interface
        └── Falls short → Modify, build an adapter, or change tools
                            ↓
                        Verify again
~~~

This is what I mean when I say “AI grows, too.” A conversation does not secretly make the underlying model smarter. The agent system as a whole gains a tested tool it can reuse, along with knowledge of the conditions under which it tends to fail.

When faced with another company's quote or a document from another field, the AI need not research every PDF tool from scratch. It can consult the previously verified tools and failure cases, judge whether they fit, and open a new line of research if they do not.

Anthropic's [Writing Effective Tools for Agents](https://www.anthropic.com/research/writing-tools-for-agents) discusses tool design, prototyping, and agent evaluation. I would take it one step further: **tool test results and operating experience should be reusable assets for the next task, alongside domain knowledge.**


#### Before installing a tool, explain what it is for

Imagine that the AI suggests using OCR on scanned quotes, but the user has never heard of an “MCP server,” an “API key,” or an “environment variable.” A page of installation commands is a poor place to start. The AI should begin with the purpose: “We just want to read the quantities and prices in the image. Let's try a sample without sensitive data first.”

Then it can explain the differences between a cloud service and processing on the user's own computer: the costs, where the data goes, and when each approach fits.

If the tool requires a login or permissions, give each party a clear step. The AI supplies trustworthy official documentation and lists the permissions it expects to use. The user signs in and approves or declines. The AI then guides the user in confirming the required capability appears in the tool list and trying it on non-sensitive data. If the user encounters an unfamiliar interface, they can send back **a redacted error message or screenshot** and have the AI explain the next step. Do not ask the user to paste passwords, tokens, or keys into the chat.

If a platform is ill-suited to configuring the tool, the AI can write instructions for another agent with CLI or IDE access. Ask it to check the operating environment and list the settings and permissions it would change, then let the user approve the changes required. The cross-platform agent must report what actually happened. “It should be installed” is insufficient.

Once the tool works, record its version and test results along with a short **quick reference**: “What does it do? Where do I open it next time? Which error tells me to stop?” The user can recognize when to use it without becoming an OCR engineer. The AI retains what it learned from the test.

---

### 6. The fourth domino: Who divides the work among agents? Why should a person assign every role in advance?

By now the task reaches beyond reading PDFs. Someone needs to organize sources, convert prices, design the interface, and test the results. The user need not decide up front which AI will research, which will code, and which will review.

The Coordinator first decides which tasks existing tools can handle, which deserve parallel work by different agents, and which would benefit from an independent check by another model.

**Same-platform collaboration** can use native subagents for research, design, implementation, and testing. Where authorization and orchestration allow, each subagent can break down its own unknowns or call tools. This is recursive problem-solving with limits on the creation of agents.

**Cross-platform collaboration** lets different platforms contribute complementary capabilities. One might excel at researching and organizing documents, another could implement the code, and a third might independently review formulas or test data. “Take a look” makes a poor handoff. Give each assignment a clear contract with a goal, inputs, deliverables, an executor identity, and acceptance criteria.

Discoveries by the people or agents carrying out the work should change the plan at the top. If the agent researching quote formats finds that an existing service handles most fields, the Coordinator has little reason to insist on rewriting it. If a testing agent finds that a comparison rule produces the wrong result, the whole team needs to revisit the assumption.

~~~text
Human intention, constraints, authorization
          ↓
Coordinator: build task graph, choose capabilities, define acceptance
          ├── Same-platform agents: research / plan / develop / test
          │       └── Research tools and break down subtasks recursively
          ├── Cross-platform agents: model specialties and independent review
          │       └── Exchange results through authorized access and shared contracts
          └── Knowledge base / tool library / MCP / APIs
                       ↑
  Discoveries and failures ─┘  Report upward and reorder tasks
~~~

Adding agents does not guarantee better results. Google Research studied 180 configurations in 2026. It found that multiple agents were more likely to help on tasks that could be parallelized. On tasks with strong sequential dependencies, they could add coordination costs and propagate errors. See [Towards a Science of Scaling Agent Systems](https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/).

Rhyzarca's earlier [article on Claude Code × OpenAI Codex Harness Engineering](https://github.com/JerryChien1031/rhyzarca-blog/blob/main/_posts/2026-10-22-claude-codex-harness-engineering-auto-workflow.md) documented a bounded, Codex-only Goal-Only acceptance check and a specified, mutually exclusive handoff from Codex PRIMARY to a native Claude Worker. This historical evidence supports the feasibility of particular components. **It does not establish end-to-end verification of Claude taking the lead in the reverse direction, arbitrary cross-platform collaboration, or this procurement case.** That limit on the evidence matters.


#### Bringing in another AI takes more than copying a sentence

Cross-platform collaboration can start without full automation. Often the simplest approach is to ask the current AI to write a clear assignment for another AI with the right tools. The user can avoid retelling the whole project or learning how to configure subagents.

Suppose the Coordinator determines that the current AI is good at requirements research, while another agent with local code access is better placed to inspect the import module. It can prepare a **handoff package** covering purpose, known facts, available tools and permissions, prohibited actions, expected output, acceptance criteria, version, and reporting format. The user need only paste the instructions into the appropriate platform and approve authorized tool operations as needed.

> The assignment should go beyond “Build me a quote system.” Try “Within the designated read-only scope, find the existing entry point for quote imports. Include its path and supporting evidence. Mark anything you cannot confirm as UNKNOWN, leave every file untouched, and return a structured receipt for the Coordinator.”

After the other AI reports back, the user takes **its actual response** to the Coordinator. The Coordinator checks the evidence before updating the task graph and knowledge base. The order is easy to overlook: **assign the work, receive the result, then set the next step in light of that result**. Issuing instructions to both sides at once, before either instruction can incorporate the other's reply, risks work continuing against an outdated context. Automated parallel assignment makes sense only when the shared task graph, versions, receipts, and dependency contracts can be synchronized reliably.

The person learns whom to ask, what each party can do, whether it has permission, and which claims in a report were actually checked. The AI preserves what it learned about each platform's strengths, limitations, and handoffs. The lessons differ, and both make the next collaboration easier.

---

### 7. The fifth domino: Research reveals several meanings of “cheapest”

Once the AI obtains the quotes, it finds that some suppliers price by the item and others by the box of ten. Some quote a low unit price and charge more for shipping.

Before ranking them, put the quotes on the same basis. Then show the user why the answer changes.

The following three quotes use **synthetic data**. Each supplier offers 100 items with the same specification and currency. Prices use the same tax basis, shipping is a fixed additional amount, and there are no discounts or special purchasing terms. Real purchasing calculations require checking whether these simplifying teaching assumptions apply.

**Table 5. Three synthetic supplier quotes for the same specification and quantity**

| Supplier | Quoting basis | Goods subtotal | Shipping | Total cost for 100 items | Average cost per item | Lead time |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| A | 10 boxes of 10, at 980 per box | 9,800 | 300 | 10,100 | 101 | 5 days |
| B | 100 items at 97 each | 9,700 | 600 | 10,300 | 103 | 2 days |
| C | 100 items at 93 each | 9,300 | 1,200 | 10,500 | 105 | 9 days |

On unit price alone, C is cheapest at 93 per item. Once shipping is included, A has the lowest total cost. If delivery is required within two days, only B qualifies. Allow five days and choose the lowest total among suppliers that meet the deadline, and A wins.

The quantities, total costs, and average costs above were independently checked against the fixed synthetic inputs. **This verifies the internal consistency of the table under those assumptions. It does not demonstrate that the OCR, the complete software, or the collaboration among agents works.**

The AI can show the results, sources, and formulas and ask, “Do you want the lowest quoted unit price, the lowest total cost, or the lowest total cost among suppliers that can deliver on time?”

The user might realize for the first time that what they want is this:

> “Convert every quote to the same units and account for shipping and lead time. Among the options that meet the deadline, choose the one with the lowest total cost. And let me see where every number came from.”

The procurement worker could articulate this after comparing the results and seeing how the original calculation could mislead. A prototype gives the user more than a screen to look at. It gives them something to try and a result they can challenge.


#### Why does changing the deadline change the answer?

When showing A, B, and C, the AI can go beyond “Which one do you want?” Offer a what-if comparison. Let the user set a two-, five-, or ten-day limit, or select “meet the deadline first” versus “minimize cost first,” and show how the result changes immediately. If the current tool lacks an interactive interface, the AI can produce three tables or a simple prototype. The user can suggest meaningful revisions without having to program.

For example, the user might say, “Sometimes my manager can wait five days, and sometimes we need delivery tomorrow. That shouldn't be a fixed condition.” The AI should replace its single ranking with **a lead-time limit the user can choose for each purchase** and show which candidates it excludes. Neither party had that requirement fully formed at the outset. They discovered it together by trying calculations and discussing the results.

The procurement worker learns to consider lead time alongside cost and spot an unreasonable AI judgment. The AI records “different purchases have different deadlines” in the new rules and tests.

---

### 8. The sixth domino: How can work continue when industry rules are private?

Next, someone discovers that one supplier offers a private discount and another has special delivery terms. Public tools and websites may have no information about either.

A handful of missing private rules need not hold up the whole system. The AI can continue parsing known data, implementing general comparison logic, and building the interface. Private discounts can become a rule module that plugs in later.

Ask the user when the issue affects the result: “Our comparison currently excludes your company's private discounts. You could provide a de-identified example of the rule, or we could leave discounts out of this version. Which fits the purpose of this exercise?”

The user only needs to decide whether this comparison should include the discount. They do not have to learn how to express it in code.

I distinguish four kinds of unknowns. Some are publicly searchable, some are accessible with authorization, some need context or a choice from the user, and some can only be settled by experiment. When information cannot be obtained lawfully or verified, or involves an illegal transaction, the AI should record the limitation. It must not fabricate a source or seek a way around permissions.

**The AI should first investigate the unknowns it can research itself, involving people when essential information, authorization, or a value judgment is needed.**


#### How can people safely share their company's own rules with an AI?

If the company has private discounts or procurement rules, the AI should define exactly what is missing and make **the smallest necessary request for data**. It has little reason to ask for the entire procurement contract or company database. Give the user a format without actual business secrets, such as “5% off orders of 100 or more items” or “delivery within five days,” and ask whether it reflects the work. When verification does require real data, follow company policy for a secure upload or controlled connection.

If users do not know whether they may share a document, help them check its sensitivity and their authorization first. Options include completing the module with synthetic data, processing the document in a company-approved environment, or entering only de-identified conditions. If the unknown affects a single branch, work elsewhere can continue wherever research can proceed safely.

The user also learns to turn “we've always done it this way” into an explicit condition, such as “exclude suppliers with lead times over five days.” That can be more valuable than obtaining the rule alone. The AI records the condition's source, scope, and version, so a one-time verbal decision does not turn into a universal rule for every company.

---

### 9. The seventh domino: How can knowledge pass between platforms using NotebookLM, Notion, and MCP?

Suppose a research agent organizes supplier data in Google's research notebook tool. Requirements and decisions live in Notion, and code and tests in GitHub. When the model changes, does the incoming agent have to repeat the research?

I would hate to repeat the research every time I switch models, or lose the reason for a decision if a notebook tool is discontinued. **We should be able to change the AI and keep the knowledge and work in progress.**

Google **renamed NotebookLM to Gemini Notebook on July 16, 2026**. It remains a source-based research tool. Google also introduced the Gemini Notebook API and MCP Public Preview, through which compatible agents can manage notebooks and import sources. At the time of writing, though, the official MCP tools primarily let users create, get, list, or update notebooks and add or list sources. **That does not establish full MCP synchronization of research Q&A, every artifact, or conversation history.** The API preview also has restrictions, including availability for personal Google accounts. See the [renaming announcement](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/), [API overview](https://developers.google.com/notebook/docs), and [MCP tool list](https://developers.google.com/notebook/docs/mcp).

Notion is well suited to recording changes in requirements, outstanding tasks, and the reasons for a choice in a place people and agents can consult together. The [official Notion MCP guide](https://www.notion.com/help/notion-mcp) says compatible AI tools can read and write to workspaces within their permissions. [Notion 3.8](https://www.notion.com/releases/2026-10-13) also identifies shared context and Skills across agents as an important direction. Notion remains one service that could be replaced. Control over the knowledge itself goes beyond any one service.

MCP (Model Context Protocol) lets agents discover and use tools through a common protocol. It **does not establish that the data is correct, resolve conflicting writes from multiple agents, or guarantee that any model can reconstruct everything its predecessor understood**. Tool discovery, authorization, and the protocol lifecycle continue to evolve in the [2026-07-28 MCP specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/). Design around the capabilities the tools actually expose at the time.

Before debating which tool is best, establish what each is responsible for:

**Table 6. What roles do Notebook, Notion, GitHub, and MCP play?**

| Tool or component | Work it can support | Assets that also need preserving |
| --- | --- | --- |
| Gemini Notebook (formerly NotebookLM) | Source research, document organization, analysis | Original sources, research evidence, versions, unverified assumptions |
| Notion | Requirements, option comparisons, tasks, decisions, human review | Decision rationale, changing requirements, work status |
| GitHub | Code, Skills, tool adapters, tests, versioning | Artifact versions, test evidence, change history |
| MCP, APIs, browsers, and other tools | Retrieve information across services and operate tools | Authorization, tool contracts, execution results, limitations |
| Rhyzarca cognitive and capability state layer (proposed design) | Relate sources, decisions, tasks, tools, and evidence | Authoritative state that can be transferred and reconstructed |

That is why I would avoid squeezing everything into one Notion database or tying all research to Gemini Notebook. A safer approach is to preserve the source lists, data formats, versions, and integration details so they can move when the tools change.

~~~text
Gemini Notebook ── Research and sources ──┐
Notion ────────── Requirements and decisions ┤
GitHub ────────── Code and tests ────────────┤
External APIs / documents ── Data and tools ─┘
                       │
              MCP / APIs / data adapters
                       │
          Rhyzarca cognitive and capability state
   Sources / versions / decisions / task graph / acceptance
                       │
        Available to models and agents by permission
             ChatGPT / Codex, Claude, Gemini…
~~~

**The diagram shows a proposed architecture. Successful cross-platform synchronization has yet to be demonstrated.** Before changing tools, check what can be exported, how fields map, whether permissions can be reconfigured, and how to recover from errors. A new AI will not spontaneously acquire the previous AI's memory. Complete external records with traceable sources give it a chance to understand what happened and why.

I expect to need handoffs. What I want is **to be able to hand work over when changing tools without starting from zero each time**.


#### Once the knowledge base is connected, see whether you can move it

Suppose the procurement worker has never used a knowledge base. Open by asking them to build a Notion database and move every document into Notebook, and they will probably get stuck again.

A more practical opening is, “How do you look at documents now? Could we start by saving a list of sources and a record of decisions so another AI can take over later?” Offer options that do not require learning every tool at once:

**Option A: The user already uses Notion.** The AI helps them see whether their current platform supports Notion MCP or another compatible connection. The user reviews the authorization screen and connects the services. The AI performs a minimal read-only test to confirm it can read the designated page, then suggests recording the latest requirements, rejected options, and open questions in the appropriate workspace. Notion's official [MCP guide](https://www.notion.com/help/notion-mcp) describes ways to connect. Entry points differ between clients, so the same button may not appear for every account.

**Option B: The user prefers NotebookLM/Gemini Notebook.** The AI helps organize official documents, test evidence, and research questions, showing the user how to import sources if necessary. If the current client supports the Gemini Notebook preview API or MCP, it can operate on notebooks and sources within the official capabilities. **If the interface offers neither research Q&A export nor a corresponding MCP tool, do not claim complete synchronization.** A checked Markdown source index, decision summary, and list of original documents can serve as portable data.

**Option C: The user prefers to connect no service for now.** The AI generates a Markdown handoff package that people and other models can read. It includes the requirements version, source links, confirmed and unconfirmed items, tool capabilities, and outstanding tasks. The user can save it in a file or Git repository they control and migrate it later to Notion, Rhyzarca, or another database.

Once the connection is in place, the AI should help the user run **a handoff rehearsal**. In another AI or a new window, provide only external records it is authorized to access. Can it identify the latest requirements and the options already ruled out? If the two accounts differ, check which summary is missing or which source lacks authorization. Ask the person which version reflects their choice.

The user gradually learns where the data lives, how to authorize access, and how to carry it to the next tool. The AI learns which data it can actually read and which access routes have been tested. **An MCP connection opens the door. A second AI successfully continuing the work verifies the handoff.**

---

### 10. How can a knowledge base help AI grow instead of just accumulating documents?

If the AI copies a summary into Notion every time it solves a problem, omitting sources, verification status, and tool versions, the knowledge base may accumulate errors as fast as it accumulates documents.

I would preserve four kinds of records:

**1. Facts and research (Evidence).** Original documents, source locations, retrieval times, conditions of applicability, and which claims remain assumptions.

**2. Decisions and the history of understanding (Decision).** What the user chose, what they declined, their reasons at the time, and the new evidence that led to a change. Preserving a superseded view helps the next agent avoid the same pitfall without giving the old answer permanent standing.

**3. Tools and skills (Capability).** Verified MCP tools, APIs, Skills, and parsing modules, with their versions, permissions, test data, and known failure modes. Check their suitability before reusing them on a new task.

**4. Execution state (Execution).** The task graph, agent identities, actual tool receipts, dependencies, artifact versions, acceptance records, and a way to resume. A chat message saying “ready to execute” cannot stand in for a tool actually accepting the operation.

These four kinds of records should agree with one another while keeping their distinctions. Reading a study does not demonstrate that a tool ran successfully. A PASS for one version does not establish that it will work on a different computer.

Next time the task involves logistics documents, the Coordinator could look up the previously used document parser and see whether it fits the new documents. Reuse it if it does. Otherwise, research alternatives and record why it fell short. That beats opening a fresh chat and researching OCR all over again.

This is what I call **Capability Compounding**. A conversation by itself does not teach the model a new skill. The next task starts with more tools and experience whose sources have been checked and whose effectiveness has been tested.

Anthropic's [Effective Context Engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) describes managing tools, data, and historical context. Its [Effective Harnesses for Long-Running Agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) discusses preserving progress across context windows. I would extend those engineering practices to managing capabilities across models, tools, and tasks over the longer term.


#### A choice made today does not always make a permanent rule

After a task, the AI should organize confirmed facts, hypotheses still to be tested, and experience with tools into candidate knowledge. Give the user a way to review it in familiar terms. For example, the AI might propose recording, “When comparing suppliers, prioritize the lowest cost including shipping.” The user can qualify that: “Only if the lead time allows. It isn't a permanent preference.”

Without that exchange, a one-time decision could harden into a rule and undermine the next job. The user learns to distinguish **personal preferences, conditions specific to this purchase, and general knowledge**. The AI learns to record where a claim applies, the degree of confidence, who confirmed it, and what would require revalidation.

**Table 7. What has each side learned from this round of collaboration?**

| What the person gains | What the AI system gains |
| --- | --- |
| Knows how to obtain documents and which fields deserve checking | Verified search routes and document parsing tools |
| Understands the distinctions among total cost, lead time, and the basis for a calculation | Revised comparison rules, test cases, and failure records |
| Understands the uses and limits of Notion/Notebook and MCP | A cross-platform source index, authorization scopes, and handoff contracts |
| Can inspect and correct the AI's advice | Explicit reasons for the person's decisions and an updated scope of applicability |

The person learns to find data, interpret quotes, and question the AI's suggestions. The AI retains the person's working habits, reasons for choices, and tested tools. **What each learns is different, and both can avoid some unnecessary work the next time around.**

---

### 11. The eighth domino: How do you keep one error from bringing down the system?

Suppose the testing agent discovers that the system treated “per box of ten” as “per item” and calculated the wrong amount. A coding agent saying “fixed” is hardly enough to put the result into a procurement worker's hands.

This is where the domino analogy helps. Divide the row into sections with checkpoints rather than treating one long cascade as success. If one section goes wrong, pause the affected part without forcing the entire project to start over. In technical terms, this is **a task dependency graph that can be partitioned, paused, and reordered**.

~~~text
U-001 Quote sources ─────┐
                         ├── D-010 Document parsing
U-002 Format research ───┘           │
                                     v
U-003 Comparison criteria ──> D-020 Units and total cost
                                     │
Interface prototype ────────> D-030 Results display
                                     │
                                     v
                            V-040 Independent acceptance
                             /                      \
                           Pass                    Fail
                            │                       │
                   Finalize this stage      Find affected nodes
                                                    │
                                             Fix and retest
~~~

Each block should preserve its goal, inputs, dependencies, artifacts, version, acceptance criteria, and evidence. If D-020 fails, revalidate the comparison results that depend on it. The completed, independent inventory of sources can stand. If the code changes, a PASS earned by the earlier version cannot carry over automatically.

The aim is to locate the error, stop it propagating, preserve correct work, and know where to resume after a pause.

Fixing an error can also create a capability. For example, “normalize quote units” could become a standalone tool. Once it passes tests with synthetic and real data and is registered, other document-analysis tasks may be able to reuse it.

This, too, is a concern of Harness Engineering. Telling an agent to “be more careful” will not stop two AIs overwriting the same file. That takes actual write management, tool execution records, version checks, independent tests, and recovery procedures. Rules should govern which operations have consequences, who is responsible, and where the evidence lives, while leaving room for the AI to choose its steps.


#### One screenshot may reveal where the AI's calculation went wrong

In practice, the user may only be able to say, “Something looks odd about this quote. I don't know what's wrong.” The AI can ask for **a cropped screenshot of the incorrect ranking**, with unnecessary fields covered, and help identify the displayed unit, quantity, and result. A question such as “Is the 980 you see here the price of a box or one item?” lets the user help without finding the bug in the code.

If the fix requires tools on another platform, the AI prepares instructions for a coding agent with test data, the expected value, the current result, and the scope of the change. The coding agent returns the code version, test output, and any unresolved issues. The Coordinator can then show the user a **before-and-after comparison** that demonstrates what changed.

A procurement worker who cannot write code might see immediately that “there's no way that's the price of one item.” The AI can turn that observation into a test and find the conversion error. The next time, the user may spot a similar problem more readily. **You can help detect a problem, describe the working conditions, and verify the fix without knowing how to repair the code.**

---

### 12. The ninth domino: Can the work continue in a different chat or on a different platform?

Suppose an AI starts by analyzing the data, but a few days later the user switches to another AI, or even replaces Notion or their notebook tool. The incoming agent should have enough to avoid opening with “What exactly are you trying to build?”

At a minimum, the new AI must be able to find the following in the saved records:

**Table 8. What does another AI need when it takes over?**

| Item | What the incoming agent must be able to answer |
| --- | --- |
| Latest requirements | What is the actual deliverable? Which choices did the user confirm? |
| Research sources | Which information was verified and which is conjecture? |
| Design decisions | Why was the current option chosen? Which alternatives were ruled out? |
| Tool capabilities | Which tools were tested? What versions and conditions apply? |
| Task graph | Which blocks have been finalized, failed, are blocked, or have unknown status? |
| Artifacts and evidence | Which code and tests support the current claims? |
| Authorization limits | What can the agent read or change? When must a person confirm? |

A fluent recap by the new AI is a poor test of a handoff. It also needs to know which work was completed, which tools actually ran, and which operations must not be repeated. A polished summary alone cannot supply that.

One test would withhold the old chat transcript and provide only the external knowledge, task graph, and capability registry. Ask the incoming agent to identify the latest user decision, the rejected options, the acceptance check still outstanding, and the reusable document parser. Then check what it actually read, the versions, and whether the test output matches.

If it cannot do that, a claim of “cross-model memory” is premature. We may have left documents behind without leaving records someone can use to continue the work.

This follows the same line of thought as Rhyzarca's earlier [“Digital Tower of Babel”](https://blog.rhyzarca.com/p/digital-babel-sovereign-continuity-en.html). Keeping the data from disappearing is only part of the task. We should be able to trace an answer to its evidence, a result to its design rationale, and a failure to a way to rebuild.


#### When you switch AIs, skip the retelling

Now try cutting off the conversation. The user opens another AI and barely remembers the technical discussion. Instead of asking for tens of thousands of characters of chat, the previous Coordinator should prepare **a compact, verifiable handoff package**: the latest requirements, history of choices, completed and blocked dominoes, an index of external knowledge, tool versions, authorization limits, and the next feasible task.

If the incoming AI has authorized MCP or GitHub access, it can use the package to read the records itself. Otherwise, the outgoing AI should produce **a startup instruction to paste into the new AI**. It should identify where to find which existing records, how to check versions, and the smallest request to make of the person if access is missing.

> You are continuing the quote comparison project. First read the authorized requirements version, decision log, tool capability list, and acceptance summary. State the current objective, which alternatives were rejected, and which task remains blocked. Mark unverified items UNKNOWN. Until you reconcile the current state, do not repeat writes, commits, or publication, or ask the user to restate the entire background.

The user brings back the new AI's first reconciliation and confirms whether it understands the objective. Only then does research or execution continue. Without an automatically shared control plane, **receive the result first, then synchronize it to the other side**. This prevents the two sides from acting simultaneously on different versions. That short human check helps cross-platform collaboration combine autonomy with an accurate understanding of the work.

---

### 13. The last domino: When do you stop exploring and deliver?

AI can keep discovering tools and breaking tasks down recursively. If every potential improvement becomes a requirement for the current release, the product will never ship.

Distinguish two answers to “What counts as done?” One is **the outcome the user needs (User Acceptance Criteria)**. The other is **the engineering checks the AI derives to achieve that outcome (Derived Acceptance Criteria)**.

User acceptance criteria come from requirements that the person and AI developed together, for example “compare costs including shipping for identical specifications and quantities, preserve the sources, and place no automatic orders.” The AI derives necessary engineering checks such as unit conversions, handling abnormal input, document parsing, and tests from those requirements.

Derived AC can be revised when the evidence warrants it, without silently relaxing User AC. Once the product meets the applicable acceptance criteria, close out the work. New research directions can go into the knowledge base and the next round of tasks.

For the synthetic case, check at least the following:

**Table 9. What should be checked before delivering the procurement tool?**

| Item | Inspectable result |
| --- | --- |
| Alignment with requirements | The user confirms lead time, total cost, source traceability, and no order placement in this version |
| Quantity normalization | 10 boxes of 10 items each are treated as 100 items |
| Synthetic arithmetic | A totals 10,100, B totals 10,300, and C totals 10,500 |
| Comparison criteria | The user can switch between total cost, lead time, and filtering by conditions |
| Data traceability | The result identifies its source and the basis for the calculation |
| Unknowns | Private discounts and unrecognized fields cannot be filled with arbitrary values |
| Recovery after interruption | A new agent can resume from a fixed state and its evidence |
| Authorization limits | Automatic payments, order placement, and changes to production data are outside the scope of this task |

**Only the synthetic arithmetic in the table has been independently checked.** The other items are proposed acceptance checks for moving from a theory to an engineered system. They cannot be marked PASS before they have been run.

A tool can reach a deliverable state while ideas for new methods await another round. There is no need to tie the two together.


#### Before delivery, let the person who will use it try it

The AI can guide the user through a short acceptance exercise in everyday terms. Upload a sample quote and ask the user to confirm the items and units extracted. Switch between two-day and five-day lead-time limits and let them observe the change. Finally, open the explanation for the recommendation and compare it with the original source. If any step fails to reflect how they work, the AI can help add or revise the corresponding acceptance criterion.

For example, suppose the user confirms, “This version already saves most of the time I spend organizing the quotes. Private discounts can wait for the next phase.” The AI should record that choice as **the explicit delivery boundary for this round**, list finished and unfinished features, and put potential additions in the backlog. Otherwise, every new feature the AI thinks of could prolong the project indefinitely.

The procurement worker learns to examine results and verify sources instead of relying on the AI's declaration of completion. The AI records which conditions counted as a pass and which questions to leave alone for now. Both sides have confirmed the outcome.

---

![Original concept diagram showing how three cycles of unknowns, agent and tool capabilities, and knowledge grounded in evidence form a transferable layer of cognitive continuity](/assets/images/posts/2026-11-06-from-unknown-to-human-ai-mutual-growth_2.svg)

*Figure 2. Finding the problem, acquiring the right tools, and recording experience all affect one another. When a model or tool changes, the decisions made at the time and the results of verification should still be retrievable.*

---

### 14. Rhyzarca's broader proposition: Let requirements, tools, and knowledge evolve together

Looking back over the procurement story, I see three things continually influencing each other.

**The problem cycle.** A person expresses a rough purpose. The AI researches, asks questions, and shows prototypes. The user gradually understands the trade-offs. Each check reshapes the requirements.

**The capability cycle.** The AI encounters a gap in data, expertise, or tools. It searches, evaluates, uses or builds tools, and organizes same-platform and cross-platform agents as needed. Once verified, the capability is retained for reuse.

**The knowledge cycle.** Research sources, reasons for decisions, lessons from mistakes, tool versions, and work status are preserved. People and agents on different platforms and at different times can continue from a trustworthy basis.

The cycles have no fixed order. Finding a tool may change a requirement, a test may overturn the architecture, seeing a prototype may change the user's preferences, and a cross-platform agent's review may send earlier work back for revalidation.

The point I want to make goes a step beyond “let AI help write code”:

> **While solving a problem a person brings to it, AI should also work with that person to discover the problem, extend its available capabilities, and leave those capabilities in a form that others can understand, verify, and inherit when models and tools change.**

Knowing a certain number of API names or database fields by heart is hardly a prerequisite for participating. Being able to explain the problem, recognize the differences among options, and say “I disagree” when necessary matters just as much.

The future I hope for gives people and AI a way to work through an unfamiliar problem and make progress step by step, without everyone first having to train as an engineer.

**An unknown need no longer end the work. Each unknown that is resolved, verified, and preserved can become the starting point for another exploration.**


#### The AI shows a way forward, and the person brings answers back from the field

Domino by domino, we see both sides solving the problem. The AI explains which tools are available, how to connect them, and what to look for on the next screen. The person brings back results from real operations, redacted screenshots, and their judgment. The AI gains local information that a web search alone could never supply.

The AI proposes a next step, the person tries it, and they review the result together. The AI stores new findings in the knowledge base, and the person becomes better at deciding what is worth doing. **The person learns to understand problems, use tools, and verify the work. The AI system retains knowledge, tested tools, and the person's actual requirements.**

Facing the unknown then goes beyond getting an AI answer or learning another prompt. **Through repeated, verifiable collaboration, both sides become better equipped to solve the next unfamiliar problem.**

---

### 🔗 Context and further reading

**External research and official sources**

- [OpenAI — Harness Engineering](https://openai.com/index/harness-engineering/): Agent-first engineering environments, knowledge in repositories, and feedback.
- [Anthropic — Building Effective Agents](https://www.anthropic.com/research/building-effective-agents): Composable agents and the coordinator-worker pattern.
- [Anthropic — Effective Context Engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents): Context, tools, and external data.
- [Anthropic — Effective Harnesses for Long-Running Agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents): Handoffs and sustained work across context windows.
- [Anthropic — Writing Effective Tools for Agents](https://www.anthropic.com/research/writing-tools-for-agents): Prototyping, testing, and improving tools.
- [Google Research — Scaling Agent Systems](https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/): Benefits and costs of multi-agent configurations.
- [Google — NotebookLM is now Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/): The 2026 product renaming.
- [Google — Gemini Notebook API/MCP](https://developers.google.com/notebook/docs/mcp): Preview interfaces and the scope of the tools.
- [Notion — Notion MCP](https://www.notion.com/help/notion-mcp): External agents' workspace read/write access and permissions.
- [Notion — 3.8 Context for Your Agents](https://www.notion.com/releases/2026-10-13): Context and Skills across agents.
- [MCP — 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/): Protocol, authorization, and extensions.

**Earlier work from Rhyzarca**

- [“Intelligence vs. Insight” (original article on GitHub)](https://github.com/JerryChien1031/rhyzarca-blog/blob/main/_posts/2026-08-18-intelligence-vs-insight-gemini-notebook-changes-perception.md): The difference between reasoning ability and a knowledge base.
- [“Digital Tower of Babel”](https://blog.rhyzarca.com/p/digital-babel-sovereign-continuity-en.html): Preserving evidence, reasons, and the human ability to retrace an understanding.
- [“Claude Code × OpenAI Codex Harness Engineering” (original article on GitHub)](https://github.com/JerryChien1031/rhyzarca-blog/blob/main/_posts/2026-10-22-claude-codex-harness-engineering-auto-workflow.md): Bounded tests, cross-platform work status, and acceptance.

---

### 🏛️ Epistemic Ledger Entry: #0010 (Candidate Entry)

- **Timestamp:** 2026-11-06T08:50:00+08:00
- **Claim:** People can start with vague, incomplete requirements and work toward clarity and product delivery with an AI agent system capable of autonomous research, acquiring and verifying tools, same-platform and cross-platform collaboration, recursive division of labor, staged domino-style acceptance, and persistent knowledge and capability state. Each resolved unknown may also build reusable capacity for later work.
- **Epistemic State:** Tentative Architecture Hypothesis. Public engineering reports and bounded Rhyzarca tests cover some underlying components. The complete loop still awaits verification.
- **Evidence Scope:** The procurement narrative and dialogue are synthetic illustrations. The quantities and prices in the table were independently checked. No end-to-end procurement prototype test, actual Gemini Notebook/Notion cross-platform migration, or arbitrary autonomous multi-model loop was performed. Rhyzarca's earlier cross-platform experiments apply only to the direction of control and test scope defined in their original report.
- **Dependencies:** Source availability and appropriate authorization, task and tool contracts, reliable execution receipts, traceable knowledge, decisions and versions, suitable independent verification, risk controls, and stopping criteria.
- **Falsifier / Revision Trigger:** Revise the scope and architectural assumptions if a new agent cannot correctly resume work from external state, tools cannot be reused reliably across tasks, coordination costs outweigh actual benefits, or unverified material in the knowledge base persistently contaminates decisions.
- **Next Question:** How can a reproducible end-to-end experiment show that the AI system has accumulated capability as distinct from a larger collection of documents?

#### Supplement to the collaboration proposition: Growth on both sides (2026-11-06)

- **Supplemental Claim:** Unknown-driven development here extends beyond one-way substitution of AI for human expertise. A complete cycle requires the AI to turn tools and options into next steps the user can carry out, choose among, and verify. The user, in turn, supplies actual screen views, authorization, contextual feedback, and judgment. Each side builds capability in a different direction.
- **Illustrative Mechanisms:** Authorized retrieval through MCP or APIs, Chrome interaction on supported platforms, guidance using redacted screenshots, handoffs of cross-platform instructions and receipts, source management in Notion/Gemini Notebook, and Rhyzarca's decision and capability registries. These are teaching scenarios introduced in this article. They do not establish testing of every toolchain described.
- **Validation Needed:** Compare two workflows on real tasks with non-specialists. One group only receives questions from an agent. In the other, the AI proactively guides tool use and cross-platform handoffs. Observe requirements alignment, completion rates, human operating burden, task recovery, capability reuse, and each side's ability to recognize errors. Preserve actual tool receipts and user confirmation records for every critical handoff.
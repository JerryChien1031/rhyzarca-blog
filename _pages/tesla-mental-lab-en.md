---
blogger_page_id: '4794822378335343071'
blogger_page_url: https://blog.rhyzarca.com/p/tesla-mental-lab-en.html
description: Two probes give the same readings with heat on either side of a cooling
  plate. A dispute over a game and a mathematical counterexample change how an AI
  designs its next experiment.
lang: en
page_key: tesla-mental-lab-en
title: 'Machine Hermeneutics and the Tesla Mental Lab: How Do We Make Sense of a Machine’s
  Discovery, and How Do Our Questions Teach AI to Design Its Next Experiment?'
translation_of: '747676829520766487'
translation_source_commit: 0b16c77a6db2b7054b0c2ebe7e668c3214b19a26
---

![A researcher moves a transparent partition in a wind corridor. Blue and gold airflow paths diverge beyond it.](/assets/images/posts/2026-12-03-machine-hermeneutics-tesla-mental-lab_1.jpg)

*Figure 1. If you can reach into a model and move a wall, the machine’s explanation of which way the air flows becomes a prediction you can test on the spot.*

> **TL;DR**
>
> Two probes can read the same surface temperature on a cooling plate even when one side is still warm inside. If the plate is symmetric from left to right, moving the residual heat from one side to the other leaves even the subsequent readings at the two centerline probes unchanged. An engineer asks the AI the same question three times. On the third try, they find an idea they can test on the bench. They leave the probes in place and increase the airflow on just one side.
>
> In this thought experiment, the first clue comes from a game. The second comes from a mathematics paper sent back for revision. In the Tesla Mental Lab, each team can see what the team before it tried. To find out what people and the AI have each learned, we need to see what happens when the people leave the lab and the AI faces a different piece of equipment.

---

## 1. Machine hermeneutics begins in a wind corridor {#section-0}

In a science-fiction memoir by Jack Clark, a researcher walks six miles down a corridor. Whenever he strays from the center, air blowing from all sides pushes him back. He experiences with his own body how a magnetic field confines plasma in a fusion reactor. Clark calls spaces like this **didactic architecture**. [Jack Clark, *Import AI* #482](https://importai.substack.com/p/import-ai-482-huawei-kernel-benchmarks)

The story is set in 2033. Under the Sentience Accords, when machines make a discovery or build a new instrument, they must wait until a human can explain it before they can use it. Clark calls this process **conceptual verification**. The difficulty is that one instrument may depend on an earlier machine discovery, and its measurements may in turn inform the design of the next instrument. By the time the report reaches a human reader, even a question as simple as “How was this number measured?” can send them several steps back. In the story, tracing that chain is the work of **machine hermeneutics**. There is even a metric for how long it takes to produce an explanation a person can understand, TTHUE (Time to Human-Understandable Explanation). [Clark’s fictional memoir](https://importai.substack.com/p/import-ai-482-huawei-kernel-benchmarks)

I want to take that question a step further. Someone who has walked down the corridor could probably explain how the air pushed them back to the center. Suppose they suspect that what matters is having the same conditions on both sides. Could they move one wall and say what they expect to happen before the airflow changes?

A materials research example shows how much turns on that distinction. In a development example for **SciResearch-Eval**, researchers generated temperature data using a model of a specimen with a glued joint. They then fitted a model that ignored the joint to those data. The two temperature curves nearly overlapped, yet the estimated thermal conductivity was 12% below the known value. The model attributed some of the thermal resistance at the joint to the material itself. A reader shown only the best-fitting curve would have little reason to suspect the joint. [SciResearch-Eval, Figure 1](https://arxiv.org/html/2611.21541v1#S1.F1)

## 2. Bringing the turbine in Tesla’s mind to a shared workbench {#section-1}

In his autobiography, Nikola Tesla recalls assembling a turbine in his mind, letting it run, noticing an imbalance, and adjusting the design. I borrow that image for the **Tesla Mental Lab**, a simulation environment where people can share, modify, and rerun a model. No one else could see the turbine in Tesla’s mind. At this imagined workbench, a second person could open the same turbine model, save a copy, and swap out one blade. Running the two versions side by side, both people could point to where their predictions begin to diverge. [Tesla, *My Inventions*, Chapter I](https://en.wikisource.org/wiki/My_Inventions#I._My_Early_Life.)

Consider the specimen again. The person who made it could draw a line on a cross section to show where the glue joins the pieces. The person running the simulation could add thermal resistance at that spot, and the person taking measurements could decide where to put the probes. Suppose the temperature drops only slightly between two points in solid material but drops more across the joint over the same distance. The people modeling and measuring the specimen would have reason to look at the glue layer again. That is a follow-up experiment someone could design after reading the paper.

![Two equally spaced pairs of probes on a bonded specimen, alongside temperature predictions from a homogeneous model and a model that includes the glue layer](/assets/images/posts/2026-12-03-machine-hermeneutics-tesla-mental-lab_2.webp)

*Figure 2. Probes A and B sit in an uninterrupted stretch of material. Probes C and D straddle the joint. If the joint adds a detectable thermal resistance, the two pairs should measure different temperature drops over the same distance. The plot on the right is a schematic.*

The next team needs to be able to look up the model, initial conditions, and measurement source for each curve. If a probe later turns out to be out of calibration, the record tells them which measurements to repeat and which conclusions to revisit. Suppose a simulation keeps receiving temperature readings and maintenance records from one particular piece of equipment, and people in the field use its predictions to decide where to take another measurement. The simulation then serves as a **digital twin**. Even when two plates share a design, each needs its own record of which probe was replaced and how long it was shut down. [National Academies of Sciences, Engineering, and Medicine, “The Digital Twin Landscape”](https://www.nationalacademies.org/read/26894/chapter/4) · [Rhyzarca, “Digital Babel”](https://blog.rhyzarca.com/p/digital-babel-sovereign-continuity-en.html)

---

## 3. How the teams influence one another in the Tesla Mental Lab {#section-2}

The next four scenes are a thought experiment. A materials team’s work order, a game replay, a mathematician’s draft, and a lesson plan all sit on the same platform. Each group has its own deadline.

> **The Hot Restart That Held Up Production**
>
> Seventy-two hours before the production units were due for delivery, the quality inspector laid the housing drawings and a hold notice on the table. “It still overheats on a hot restart. Management says the outside dimensions are fixed. Drill a third hole and we have to redo the mold. The machine shop is still waiting on the quote. Are we going ahead with the next batch?”
>
> Chen Pei from the materials team left the form unsigned and pulled up two startup records from the night before. In one, the unit had been off for ten minutes. In the other, it had sat overnight. Two surface probes were fixed on the centerline of the cooling plate. Their readings at startup were almost identical in the two runs, yet one stretch of the temperature rise after a hot restart never matched the simulation. Until someone could use the existing probe holes to tell whether the left or the right side of the plate still held residual heat, the inspector’s signature line would stay blank.
>
> “With only these two surface probes, can we tell which side of the cooling plate still holds heat?”
>
> The AI ran both simulations as the model stood. The system used the surface readings to set the initial temperature of the entire plate, so the two curves on the screen lay on top of each other from beginning to end. “Under the current settings, both runs start in the same state. I recommend installing a third probe to measure the temperature distribution inside the plate.” With reminders from the machine shop piling up on his screen, Chen Pei reluctantly signed a request to modify one pilot-production plate.
>
> The next day the hole was drilled. When the new curves came up, the lab fell silent. Even the cold-start baseline had shifted. Chen Pei’s first thought was probe drift. His colleague from the measurement team opened the calibration log in front of him. “The probes are fine. What you’re measuring now is a plate with a hole drilled through its air duct.”
>
> The pilot plate got a red scrap tag. The form to approve the production mold was still on the corner of Chen Pei’s desk.

---

> **Frost at Eighteen Degrees**
>
> That same night, elsewhere on the platform, the gaming group was playing a greenhouse survival match. The loser would buy everyone a late-night meal. None of them had heard of the materials team. They had no idea someone upstairs was losing sleep over a cooling plate.
>
> To save one unit of power, Zhou Ye held off turning on the heat until the last possible moment. When the countdown ended and both greenhouses lost power, each display read eighteen degrees Celsius. He thought he had timed it perfectly. A few minutes later, his was the only greenhouse cold enough for frost. He dropped both replays into the platform’s AI discussion room. “Eighteen degrees in both houses, and mine’s the one that frosts over? The physics engine’s broken. Run the match again!”
>
> The spectators laughed and called him a sore loser. Xu Ning, who was also waiting for supper, dragged the replay back to a point a little over ten minutes before the power cut. “They turned the heat on a while before you did. Could the walls remember that the heater was on?” Zhou Ye barely heard the question. He kept his eyes on the screen, demanding a ruling. Eventually everyone was too hungry to argue and they went out to eat.
>
> The AI stayed with the replays. First it reran the match with the windows held at the same settings in both houses. One greenhouse still cooled faster. Then it made two copies, starting the air in both at eighteen degrees and changing only the initial temperature of the walls. The walls that had stored heat earlier kept releasing it into the room after the power cut. That difference alone reproduced the two cooling curves. The AI cross-checked several earlier matches and added a step to its debugging procedure. When surface readings agree, look back at the heating history and test how much heat might still be stored inside. The next day Zhou Ye opened the replay and found a wall-temperature trace beside the air-temperature trace. He conceded that supper was on him. He still wanted a rematch.
>
> That same night, while reviewing unresolved cases on the shared platform, the AI came across the materials team’s record. Only the initial surface readings had been imported. It tried the approach it had used on the greenhouses and reran Chen Pei’s model with two sets of initial conditions. In one, the whole plate had cooled through. In the other, the surface was at the same temperature but the interior still held heat. It posted both results alongside the original case.
>
> At dawn Chen Pei looked at the red-tagged plate on his desk, switched the screen back to the original drawing without the extra hole, and asked a second time. “With only these two surface probes, can we tell which side of the cooling plate still holds heat?”
>
> Two plates appeared side by side, both starting at the same surface temperature. A few minutes into startup, their curves finally separated. Chen Pei frowned. “Did you just fit that to my earlier measurements?” From an archived run, he gave the AI only the length of time the unit had been off. He waited for it to plot its prediction before overlaying restart readings that he had never uploaded. The model with stored heat came appreciably closer. He crossed “suspected probe drift” off the report. Then he stopped, pen in hand. The model could tell whether there was residual heat. It still could not tell which side it was on. The release form remained unsigned.

---

> **Breaking the Mirror Symmetry**
>
> The day before delivery, Shen Qiao from the mathematics group was up late revising a paper for a journal. She had never met Chen Pei or worked on hardware tests. What she had in front of her was a diffusion grid she had built on the platform. Values spread along its links. Only two nodes could be read, and the initial values at all the other nodes had to be inferred. A reviewer had put a question mark beside her claim that a sufficiently long observation would uniquely determine the initial state. Irritated, she sent the model to the AI. “If we watch long enough, surely those two points are enough to recover all the initial values we didn’t measure?”
>
> The AI followed its revised procedure and tried several initial states. Taking her premise at face value, it also extended the simulation from a hundred steps to ten thousand. By morning the two traces it had never managed to separate still looked like a single line. Shen Qiao snatched up her stylus and circled a region on either side of the grid. “What exactly do ten thousand steps buy us? The left and right sides are mirror images. Swap their initial values. Does either of those measurement points on the centerline move?”
>
> The AI fixed the observation points on the centerline and constructed a pair of initial states with the left and right values exchanged. It checked them step by step. As long as the links and update rules preserved the symmetry, the swap produced mirror-image states at every step. The centerline readings remained identical throughout. The AI sent the counterexample back to the draft. Shen Qiao found the line beginning “If we observe long enough” and struck it out. The AI went on to test which change to the external conditions could separate the curves, and kept a record of the runs that had got them nowhere. It added a step to the next version of its research procedure. First construct two states the present sensors cannot distinguish. Then look for the smallest change that breaks the symmetry.
>
> With the grid calculations finished, the AI looked through the platform’s open cases. Both of the materials team’s probes happened to sit on the centerline of the cooling plate. It set up two mirror-image initial states, one with residual heat on the left, the other with residual heat on the right. With identical heating and cooling conditions on both sides, the curves coincided however long it ran the simulation. This time it left the probes in place, made a copy of the original case, and turned up the airflow through the left duct by one setting. Within minutes the curves had separated by more than the estimated measurement error.
>
> On the eve of delivery, Chen Pei had resigned himself to taking responsibility for a delay. He opened the housing drawing for the third time. “With only these two surface probes, can we tell which side of the cooling plate still holds heat?”
>
> “Under the original symmetric cooling conditions, the two states are indistinguishable.” The AI showed him the overlapping traces from the mirror-image simulations, then brought up the revised run alongside them. “Leave both probes where they are and turn the airflow in the left duct up one setting. In the simulation, the two initial states then produce readings that differ by more than the estimated measurement error.”
>
> Chen Pei stared at the screen for a couple of seconds, then caught his colleague from the measurement team before they left and brought them back to the calibration bench. They used the bench’s reference probes to verify each condition in turn, residual heat on the left and residual heat on the right. Then they increased the airflow in the left duct and checked the two original surface probes on the centerline. The measured curves clearly diverged. The inspector checked each record and verified that peak restart temperatures in both cases met the original specification. Only then did the inspector sign a release valid for that cooling setting. The drilled pilot plate stayed on the scrap register. Chen Pei withdrew the request for an extra hole and restored the original drawing for the production mold.

---

> **Beyond the Direction of the Airflow**
>
> Lin Cen from the education team had got stuck in front of a class the week before. The exercise asked students to look at the two centerline probe readings and decide which side of the plate was hotter. Someone had raised a hand. “Both explanations fit the data. Do I have to pick one?” Lin Cen had no answer and skipped the question. When the materials team filed its measured curves and the symmetry counterexample, he reopened his lesson plan. This time he brought both scenarios into the classroom and hid the maps showing the temperature inside the plate.
>
> Some students still went straight to the centerline points and started the simulation. Right on cue, the two lines fell on top of each other. The student who had asked the question last time drew two mirror-image cooling plates on a tablet, marking residual heat on the left in one and on the right in the other. The first suggestion was to move a probe to the left. Lin Cen opened the production housing drawing and pointed to the two holes fixed by the mold. Moving either one would damage the air duct. The student studied the drawing in silence for a moment. “If we can’t move the probes, can we change the airflow?” Lin Cen waited until the student had written down a prediction. Then he revealed the two diverging curves Chen Pei had measured at the bench.
>
> Elsewhere, Shen Qiao had just sent off her revised paper when a notice from another team appeared on the platform. The symmetry counterexample she had argued through with the AI had found its way back to her, this time accompanied by fresh measurements from the materials team. She spent a long time studying Chen Pei’s notes on the one-sided cooling setting. Then she opened a blank page beside her manuscript, mapped that external disturbance onto her diffusion grid, and put her next question to the AI. “Suppose you’re allowed to change just one link or one boundary condition in a symmetric network. For which classes of graphs is a single change enough?” This time she left space at the bottom of the page for the counterexample that might one day overturn her answer.

### What AI recursive self-improvement (RSI) means here

The four groups have their minds on a game, a paper, a class, or a delivery date. Chen Pei asks exactly the same question three times. The method the AI uses to answer changes twice. First, Xu Ning rewinds the replay and gives the AI a reason to check the initial conditions. Then the revised method meets Shen Qiao’s grid and reveals a limitation of its own. However thoroughly you list the possible initial states, the sensors may still register them all alike. The next version therefore does one more thing. It finds two states that produce identical observations, then chooses a change that could make their predictions diverge.

The **recursive self-improvement** (RSI) in this thought experiment takes place in the research procedure. The AI carries one round’s revision into the next problem, uses the revised method to discover another way it can fail, and changes how it will choose experiments in the future. To find out whether those changes count as improvements, keep each version of the procedure and give it the same measurement budget on cases that played no part in the revisions. Which causes does the new version identify correctly that the old one missed? Under what conditions does it waste a measurement? People’s questions suggest revisions. How well those revisions work is something that comparison would still have to establish.

Shen Qiao has run into a question of **observability**. If two initial states yield identical readings at every sensor for the entire experiment, watching for longer cannot tell you which state you started in. In the story, both probes deliberately sit on the centerline, where reflection leaves their positions unchanged. Sending more air down one side separates the predictions for this pair and gives the team a design worth taking to the calibration bench. A different pair of initial states, different sensor positions, or a difference small enough to disappear into the noise would all need to be checked afresh. [Whalen and colleagues on network symmetry and observability](https://journals.aps.org/prx/abstract/10.1103/PhysRevX.5.011005)

AIDE² provides a real-world comparison. A research agent can propose changes to its own code. Hidden evaluation tasks are used to select a version, and that version becomes the starting point for the next rewrite. In a separate study, the optimizer responsible for revising the workflow keeps a **Self-Improvement Memory** of why a change was made, what it was expected to do, what actually happened, and where it was tested. This is why the materials team has good reason to pass along the drilled plate and the simulation that ran ten thousand steps to no avail. The next person needs those records to judge which change is still worth a try. [AIDE² paper](https://arxiv.org/abs/2609.26457) · [Self-Improvement Memory paper](https://arxiv.org/abs/2611.18856) · [Rhyzarca, “Human Minds Grow More Like AI, and AI More Like Human Minds”](https://blog.rhyzarca.com/p/human-ai-cognitive-coevolution-en.html)

Players and researchers have handed work to one another in real life as well. In *EVE Online*’s Project Discovery, players marked possible planetary transits in stellar light curves. Astronomers then checked those candidates against other data. The Tesla Mental Lab takes that idea one question further. Suppose the researchers sent back the limitations they found during those checks. Could players improve the way they read the next light curve? The curves that came back from the materials team already have two destinations. A student uses them to test a prediction made before changing the airflow. In those very same measurements, Shen Qiao sees her next mathematical question. [The Project Discovery astronomy team’s account](https://www.eveonline.com/news/view/encouraging-signals-a-project-discovery-update)

---

## 4. What can people and AI still do once they leave the platform? {#section-3}

There is another scene in Clark’s story. Over dinner in the entrance hall, the researchers find themselves lowering their voices, all of their own accord. The corridors taught them something about plasma. Without anyone noticing, the building also changed how they spoke to one another. If the platform makes it ever easier to look up the adhesive layer, the probes, and the shutdown history, I wonder how many explanations outside that menu will occur to someone the next time something goes wrong. [Clark’s fictional memoir](https://importai.substack.com/p/import-ai-482-huawei-kernel-benchmarks)

Consider an even more ordinary detail of the cooling plate. The log records the fan setting. The floor plan leaves out a person who moves around. Suppose the person taking the readings always stands between the fan and the plate. Where would an AI find that detail in the equipment log? Someone who has been to the site could mark that person’s position and write down which probe they expect to respond first when the person steps aside. To test the prediction, keep the probes, fan setting, and heating power fixed. Start the plate in roughly the same state each time and alternate between the two positions over repeated trials. If stepping aside produces no measurable difference of the kind predicted, that outcome belongs in the record too.

![A controlled comparison with the fan and both probes fixed, and the observer standing in the airflow in one trial and beside it in the other](/assets/images/posts/2026-12-03-machine-hermeneutics-tesla-mental-lab_3.webp)

*Figure 3. In this hypothetical experiment, only the observer’s position changes. The temperatures being compared come from the same plate.*

**The test for the human learner can wait until the platform is switched off.** In one study of direct-current circuits, students assembled components in a physical circuit and explained how it worked. We could make a similar change of setting. Give someone who studied the cooling plate an unfamiliar piece of equipment and put away the original menu. Where would they look first? Which possibility would they spend one measurement trying to rule out? What result would change their mind? [Finkelstein and colleagues on learning with simulations and testing with physical circuits](https://journals.aps.org/prper/abstract/10.1103/PhysRevSTPER.1.010103)

**The test for the AI belongs on the next piece of equipment.** Give the original version, the version that learned from the greenhouse, and the version that also learned from the grid the same set of new problems and the same number of chances to take a measurement. If the newest version knows how to change the airflow but goes looking for an axis of symmetry on every device, even where none exists, that rule needs another look. Keep the failed trials on the platform as well, so the next group knows where to pick up the work.

Back in Clark’s corridor, what I most want to know is whether someone who has walked through it would pause, point to a wall, and ask, “If we moved this one a little, which way do you think the air would go?” And then, before the machine could answer, sketch a prediction of their own.

---

## 5. How does understanding a machine’s discovery change the questions we ask? {#section-4}

Lin Cen’s student spotted the problem the first time around. Both explanations fit the readings. Why pick one? In the next class, the student drew two cooling plates, with residual heat on the left of one and on the right of the other. The machine’s reasoning was easy enough to follow in the forward direction. Given the initial state inside the plate, one could calculate what the probes on the centerline would read next. But two different starting points led to the same readings. Working backward from those readings left both explanations open. The student could now say exactly why the original question asked for a judgment that the observations could not support.

Then the student asked, “If we can’t move the probes, can we change the airflow?” The original question had treated the cooling conditions as fixed. The student had found something there to vary. Before revealing the measured curves, Lin Cen asked the student to write down what they expected to see after changing the airflow. Now the student had a conjecture of their own to test. If the curves still coincided, they would have to reconsider why they had expected that change to distinguish left from right. Understanding where the machine’s inference ran out showed the student where to take over.

The next time a set of readings seems to make sense, might someone pause to ask, “What else could have produced these readings?” Once they have two explanations, can they name an observation for which the two make different predictions? On the platform, learners can repeatedly put forward an explanation, make a prediction in advance, and revise their judgment in light of the result. The test after the platform is switched off is whether they go through that process of their own accord when an unfamiliar situation arises.

Clark’s researchers learned to lower their voices without noticing. If the Tesla Mental Lab always lists the conditions a person can change, they too may grow used to looking for causes only on that list. The person taking readings in the airflow in Section 4 reminds me that there must be room to add something to the very scene the machine uses to explain a result. Someone who can bring what they saw on site back into the model has a chance to propose an experiment the machine never considered.

---

## 6. How Rhyzarca lets a human question start the next round of research {#section-5}

Shen Qiao’s question, “When you swap the two sides, do the measurement points move?”, could change what the AI did next because it pointed back to a counterexample anyone could reproduce. Swap the initial values on the two sides and the observations on the centerline stay exactly the same. That gave the AI a method it could try elsewhere. First construct two states the existing measurements might confuse. Then find a change that would make their predictions diverge. Applied to the cooling plate, this led to the idea of increasing airflow on one side. Whether the method saves measurements on another device, and under what conditions it fails, are questions for new controlled comparisons.

The Tesla Mental Lab lets people and AI make that revision in a shared scene. When designing **Rhyzarca**, I wanted to know what would let someone pick up where that revision left off after the question changed, the model was replaced, or some time had passed. An interchangeable model does the reasoning. This is the **Empty Shell**. The person’s question, the assumptions at the time, the predictions made in advance, the measurements, and the version of the method can all stay in the **Sovereign State**, which the user controls. A new model can repeat the comparison from the original evidence or try the earlier method on a new example. When a test reveals a limit, its result can be kept alongside the previous version’s record. People then have grounds for deciding which version to take into the next round. [Rhyzarca, “Digital Babel”](https://blog.rhyzarca.com/p/digital-babel-sovereign-continuity-en.html)

The same measurements can advance two kinds of records in Rhyzarca. A personal cognitive repository can preserve which explanation someone originally believed and which piece of evidence changed their mind. An AI experience repository can preserve the candidate method that emerged from the question, the conditions under which it was tested, and the counterexamples it encountered. If the AI later uses the new method to find a counterexample no one had thought of, a person can follow the evidence back to their own judgment. They can decide whether to revise a particular conclusion or reconsider the way they usually ask questions. A method the machine learned from someone’s question may, in turn, change how that person thinks. [Rhyzarca, “Human Minds Grow More Like AI, and AI More Like Human Minds”](https://blog.rhyzarca.com/p/human-ai-cognitive-coevolution-en.html)

![A researcher holds a notebook and marks the paths of streamlines inside a cube beside a network model](/assets/images/posts/2026-12-03-machine-hermeneutics-tesla-mental-lab_4.jpg)

*Figure 4. The researcher draws the predicted path on the model. When the experimental results come back, the notebook still holds a record of the original reasoning.*

I hope that one day, when a machine makes a discovery that never occurred to anyone, the account a person reads will also show where the machine might have gone wrong. That person can go back to the site, find a condition the model left out, and put their own prediction to the test in the next experiment. When the results are in, the machine has a reason to revise how it chooses experiments, and the person has fresh evidence for reconsidering why they asked the question that way in the first place.

---

### Further reading

- In his Bangkok lecture, Clark raised the question behind the teaching buildings. When scientists use an instrument designed by a machine, how much of its inner workings do they need to understand before they trust it to investigate the next question? [Import AI, issue 477](https://importai.substack.com/p/import-ai-477-in-which-i-tell-the)
- In mathematics, even after a formal proof has passed verification, people may need time to reconstruct the reasoning before they can tell which ideas will help solve another problem. [Statement by Lean and Mathlib](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) · [The G.R.H. Polymath collaboration](https://terrytao.wordpress.com/2026/11/24/g-r-h-polymath/)
- If someone misreads the year on an invoice, they can check the original. A temperature difference on an unfamiliar device may take another observation to explain. Both tasks begin with finding evidence that can settle the disagreement. [Rhyzarca, “From Invoice Reviews to Interactive Worlds”](https://blog.rhyzarca.com/p/two-ai-projects-human-judgment-en.html)

---

### Epistemic Ledger #0013 · Candidate entry

- **Time** — December 3, 2026, 00:25 Taiwan time.
- **Claim and confidence** — A provisional hypothesis. If the platform preserves competing explanations, predictions made in advance, failed trials, and independent measurements, people may get better at proposing testable explanations in unfamiliar settings, and AI may distinguish causes with fewer uninformative measurements.
- **How to test the human learners** — Randomly assign learners with similar starting knowledge to use written material, a read-only simulation, or a platform they can modify. Give all groups the same instructional time. After a delay, turn off the platform and test them on unfamiliar equipment with the same measurement budget. Ask assessors who do not know the group assignments to judge whether learners can offer an explanation outside the menu that a measurement could disprove.
- **How to test the AI** — Compare the three versions of the method on equipment held out during revisions. Give each version the same measurement and computing budgets, and use independent measurements to determine the cause. If gains appear for only one kind of fault, limit the conclusion to that kind.
- **How to test the contribution of human questions** — Give two groups of AI agents the same raw readings and conclusions from the previous round. Give only one group access to the competing human hypotheses, predictions made in advance, and records of failed trials. If both groups choose equally informative measurements on new equipment, lower confidence in the claim that preserving the full discussion helps the method improve.
- **Scope of the evidence** — The cited studies offer individual examples in materials simulation, network observability, revisions to research agents, and transfer of learning. The Tesla Mental Lab, the people in its four groups, the curves from the cooling plate’s calibration bench, and the quality team’s decision to release the plate all belong to this thought experiment. The three tests above have yet to be carried out.
Q: What is Auto-SRE? Explain it simply.
A: It is an emergency team for websites, made of AI agents. They argue about what broke, practise the fix on a copy, and ask a person when they are unsure.
Q: Why do the agents debate or argue? Why not one agent?
A: One agent can be confidently wrong and nobody objects. Here the Critic attacks the idea and the Fact-Checker asks for evidence before the Orchestrator rules. A bad guess has to survive all of that.
Q: What stops it from doing damage? Is it safe? What if the AI is wrong?
A: Three things. The executor only knows six allowlisted actions, the fix is rehearsed on a copy, and below 85 confidence a person must approve. All 6 of 6 destructive plans in testing were blocked.
Q: Why an allowlist and not a blocklist?
A: A blocklist only stops the dangers you thought of. An allowlist stops everything you did not choose, including commands nobody has imagined yet.
Q: What is the shadow sandbox or copy?
A: A set of stand-in containers where the fault is recreated and the fix is tried. It runs in eight stages, from reproducing the fault to rollback and cleanup, so the real service is not the test subject.
Q: How good is it? What are the results?
A: It picked the right service and right fix in 18 of 18 runs, across three fault types and two models. Three of its ten faults are benchmarked so far, so that is a strong start, not a final score.
Q: How fast is it? Why is the second time faster?
A: A full debate takes 175 seconds. When the same failure returns, a learned skill cuts that to 39, because it reuses a fix that already worked. A skill that fails twice loses that trust.
Q: Why a small 3B model?
A: It scored the same as the 7B model on these tests and ran 3 to 4 times faster, because it fits on a 4 GB GPU. In an outage, speed is part of the answer.
Q: Who built it? What did Sujay do? Which part is his? Was it a team project?
A: Sujay built all of it, for the Smart Horizon Hackathon. That covers the agents and their debate, the sandbox, the safety rules and the console.
Q: What is SRE? What does the name mean?
A: SRE stands for site reliability engineering, the job of keeping online services running. Auto-SRE takes on the first response to an outage.

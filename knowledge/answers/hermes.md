Q: What is the difference between HERMES and Dependabot or other update tools?
A: A usual update tool offers you a newer version. HERMES goes on to ask whether that change is safe in your project, and looks for proof before it says yes.
Q: Why not simply update every package?
A: Because an update can fix a security hole and break your app on the same day. HERMES caught one update that would have broken 104 tests.
Q: Does the AI decide if a fix is safe?
A: No. Fixed rules and real test runs decide. The AI can help explain, but it does not get the final word.
Q: What is a vulnerability, package or dependency?
A: Most software is built from ready-made pieces called packages. A vulnerability is a known weak spot in one of them, and your app inherits it without you writing a line.

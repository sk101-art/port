Q: What is Daemon Hour? Explain it simply.
A: It is a game show running on everyone's phone inside a hackathon. Teams win or lose minutes in auctions, spins and bingo, and a sand clock counts down their own deadline.
Q: Did people really use it? How many users?
A: Yes. More than 200 people in 25 teams used it live at the club's own event.
Q: How did it cope with so many phones on one Wi-Fi?
A: Each phone asks only for its own small update, about 150 bytes every 6 seconds, and stops when the tab is hidden. Broadcasting everything to everyone would have been far heavier.
Q: Why does the sand clock run outside React?
A: Thousands of grains move every frame. If each one asked React to redraw, a cheap phone would choke, so the clock draws itself and React leaves it alone.
Q: Why 8-hour sessions?
A: With one-hour sessions, the whole hall would be signed out together and rush back in at the same moment. Eight hours covers the event, so that second rush never happens.
Q: Can I play it or log in?
A: You can see the login panel and its sand clock. The game itself opens only for registered teams.

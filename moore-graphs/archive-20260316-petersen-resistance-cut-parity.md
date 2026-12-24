# Petersen resistance: the proof uses named cuts, not a prime analogy

[Archive source](https://github.com/eliottcassidy2000/math/commit/1e11f50c5c6ae8ec924da13c50053dddac44a6b4).

Define edge resistance as the minimum number of edges to delete for a proper 3-edge-coloring. In a cubic graph with a 2-factor, deleting one edge from every odd component of that factor gives a 3-edge-coloring: alternate two colors on each remaining path or even cycle and use the third color on the complementary matching. Thus resistance is at most oddness under this convention.

For Petersen, use outer and inner pentagons labeled mod 5, with steps 1 and 2 and indexed spokes. A Hamilton cycle would use two or four spokes. Two require their indices to be adjacent in both pentagons (each path must span its pentagon), which is impossible. With four, rotate the unused spoke to 0. In the outer pentagon both edges at 0 are forced, so the remaining chosen outer edge is 2–3. In the inner pentagon both edges at 0 are also forced, leaving 1–4. These edges and the spokes at 1 and 4 already close a proper 5-cycle. So every 2-factor of the girth-five graph is a pair of odd pentagons. In a 3-edge-coloring two colors would give an even 2-factor, a contradiction.

Deleting just one edge cannot fix an even-order cubic graph: for each color the vertices missing it are even in number, since its color class is a matching. The only two deficient endpoints must therefore miss the same color, allowing the edge to be restored. Hence Petersen's resistance and oddness are both exactly two. The lower bound uses a global parity constraint, not an assumption about how snarks factor. The archived Petersen-minor conjecture is not needed here.

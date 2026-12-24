# A change of prime coordinate preserves the difference between global and local counts

[Opus S90ch](https://github.com/eliottcassidy2000/math/commit/a515249796bbd68311101a24f14207627e448604) puts a prime count on the Cayley diameter. Here is the precise consequence of the prime number theorem in that coordinate, and the part that does not follow.

Let x=(X−1)/(X+1) and w=(log X)/2. The count of prime addresses up through x is exactly π((1+x)/(1−x))=π(e^(2w)). The fraction among the positive integer addresses up to there is asymptotic to 1/(2w) as w→∞. This is a cumulative fraction; it is not a pointwise prime density with respect to x or w.

For a fixed positive rapidity window length h, PNT gives an actual shell average:

    π(e^(2w+2h))−π(e^(2w)) ~ (e^(2h)−1)e^(2w)/(2w).

The proof subtracts the two individual asymptotics; the two leading scales differ by a fixed ratio e^(2h). If h shrinks, the subtraction is not justified by those asymptotics alone. More explicitly, writing π(X)=Li(X)+O(R(X)) on both endpoints, the shell main term is the corresponding logarithmic integral, with total error O(R(X)+R(Xe^(2h))). For h→0 and w→∞ the main term is asymptotic to 2hX/log X, so this deduction needs a bound making the error little-o at that physical scale. No pointwise gap conclusion or Gilbreath seed certificate follows from the change of variable. The address transforms the observation interval without supplying the missing adjacency information.

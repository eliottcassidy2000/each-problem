# S148 — exact Pell plateau widths and two asymptotic record scales

Status: elementary proof for the vertex birth-edge count of square-sum graphs. No Hamiltonicity or prime-distribution result.

Source [S148 Pell plateaus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/pell_plateaus/PELL_PLATEAUS.md) proves d(n-1)=d(n)=d(n+1) at every cancellation of square death and birth. Here recover the entire maximal constant interval and its record envelope.

Let d(n)=floor(sqrt(2n-1))-floor(sqrt(n)), n>=1. The first term increases at b(s)=floor(s²/2)+1, s>=2; the second at r², r>=2. At a cancellation n=r²=b(s) one has s²=2r²-1 (s odd) or s²=2r²-2 (s even). The source lists both Pell families and proves they exhaust the cancellation centers.

## Exact maximal intervals
For every such cancellation r>=2, the maximal plateau containing r² is
```
[b(s-1), b(s+1)-1],
length 2s.
```
More explicitly its endpoints are [r²-s+1,r²+s] for odd s, and [r²-s,r²+s-1] for even s.

Proof: direct substitution gives the endpoints b(s±1). Both lie strictly between the neighboring square deaths (r-1)² and (r+1)². For odd s this is immediate from s<2r. For even s we also use s<2r-1, since r>=2 and (2r-1)²>2r²-2. Thus the only death between these two births is the one at r², cancelled by the middle birth. The two boundary births are uncancelled since their positions lie strictly between the neighboring square deaths and differ from r². No other event occurs in the interval, and both boundaries change d by +1. This is therefore the entire maximal plateau.

At n=9 (s=4), the plateau is n=5,...,12 of length8. At n=25 (s=7), it is n=19,...,32 of length14. At n=289 (s=24), it is n=265,...,312 of length48. These are wider than the three central vertices identified in the source.

## Sharp asymptotic record scales
Let L(N) be the longest constant run fully contained in [1,N]. Then
```
liminf_(N->infty) L(N)/sqrt(N)=sqrt(2),
limsup_(N->infty) L(N)/sqrt(N)=2sqrt(2).
```
Using maximal intervals instead of completed runs at the right boundary changes neither conclusion; a run containing N can be restricted to [1,N].

Proof: outside cancellation plateaus, a constant run cannot cross an uncancelled birth. Adjacent cancellations in the birth list are impossible by the previous proof (the two neighbor births of each cancellation are uncancelled). Hence such a run lies between consecutive births and its length is at most sqrt(2N)+O(1) if it meets [1,N] (the next birth is at distance O(sqrt N)). Every cancellation plateau meeting [1,N] has r²<=N+O(sqrt N), so its full length 2s<=2sqrt(2N)+O(1). The limsup is attained by N=b(s+1)-1 along the infinite Pell cancellations.

To bound the liminf below, fix epsilon>0. In [(1-epsilon)N,N], the number of births is sqrt(2N)(1-sqrt(1-epsilon))+O(1), whereas the number of deaths is sqrt(N)(1-sqrt(1-epsilon))+O(1). For any large N there are therefore two consecutive births inside the window with no death strictly between them (indeed the birth intervals outnumber deaths by an unbounded amount). The interval from the first birth to one before the second has constant d, even if a boundary itself is cancelled, and length sqrt(2(1-epsilon)N)+O(1) or larger. Let epsilon tend to zero.

For equality along a subsequence use the source's Pell families. Write lambda=3+2sqrt(2). The consecutive alternating center radii are
```
r_j=(lambda^j+lambda^(-j))/2,
R_j=((1+sqrt(2))*lambda^j+(sqrt(2)-1)*lambda^(-j))/(2sqrt(2)).
```
The second formula follows from conjugating the norm-negative unit. One has r_j<R_j<r_(j+1) for j>=1, and r_(j+1)/R_j tends to lambda*sqrt(2)/(1+sqrt(2)) = 2+sqrt(2). Use N just before the start of the cancellation plateau at r_(j+1)², e.g. b(s_next-1)-1. Then sqrt(N)~r_(j+1). Any previous cancellation plateau is no longer than 2sqrt(2)R_j+O(1), with ratio tending to 2sqrt(2)/(2+sqrt(2))<sqrt(2). All noncancellation runs have ratio at most sqrt(2)+o(1). Together with the lower bound this proves the liminf.

## Structural use
The same birth/death events are visible in S147's graph growth; cancellation causes a *doubled interval*, not a local three-cell coincidence. This fits S146's exact site versus start window statistics, S124's scale-renewal events and the earlier Gilbreath staircase first-hit boundary. A physical plateau ends at the neighboring uncancelled births, not at a heuristic Pell center. It is not an identified causal mechanism for a Hamilton path or for Gilbreath's prime differences.


Exact finite check of 5328 sites on all cancellation plateaus at r<=2000, including both outside boundary changes. All passed.
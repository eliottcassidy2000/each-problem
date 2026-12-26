# Composite odd-cycle saturation: the exact square-divisibility threshold

Extends [the prime-cycle carrier](https://github.com/eliottcassidy2000/each-problem/commit/2b81bface4c02cd297c4014c977021bd38d63420) and [the connected ternary construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798289648256189). The new point is a physical lift for every odd composite cycle length, including nonsquarefree lengths. The threshold is not p|t for composite p.

**Theorem.** For any odd integer p>=3, there are arbitrarily large connected arc-cycle incidence boards D such that p divides |E(D)|, each arc lies in exactly p directed p-cycles, and the uniform t-sheet blowup has a partition into directed p-cycles iff p divides t^2. Consequently the least saturation sheet count is t0=product_{r^e||p} r^ceil(e/2). For p=9,25,27,45,225 this is respectively 3,5,9,15,15, whereas squarefree p=15,105 requires respectively 15,105.

## Carrier

Put B=p-1. Take sufficiently large odd ell=p(1+2pk), set n=(B^ell+1)/p^2, and a_j=(-B)^j mod n, j mod ell. For every prime r dividing p, LTE gives v_r(B^ell+1)=v_r(p)+v_r(ell)=2v_r(p), so n is an odd integer coprime to p and to B. The order of -B is ell: it divides ell, and a proper divisor d<=ell/3 would require n<=B^d+1, false for large ell. There are no opposite steps since ell is odd.

For any nonempty zero-sum word of <=p steps, rotate its exponents at a largest cyclic gap. This gap is >=ceil(ell/p), and the rotated exponents lie between 0 and ell-ceil(ell/p), including exponent zero. For large ell the absolute integer sum is <=p B^(ell-ceil(ell/p))<n. It must be zero as an integer. Mod B forces a positive multiple of B terms at exponent zero. At most p=B+1 terms are available, so exactly B occur at zero, and the sole remaining term must be -B, at exponent 1. (For B=2 the same conclusion holds.) Thus no shorter zero-sum word exists. Every p-cycle is exactly B repeated steps a_j followed by one a_{j+1} at some translated start, up to cyclic rotation. It is simple: any repeated vertex would yield a shorter zero-sum word.

Each arc lies on p such cycles, one at each position r=0,...,p-1: positions 0..p-2 of its own type and last position of the preceding type. Consecutive repeated-step arcs occur together in some cycle, and each a_j is a unit mod n, so every arc of a type is connected through shared cycles to every starting position. The last step joins consecutive types. The incidence graph is connected; the total edge count ell*n is divisible by p.

After a uniform t-sheet lift, any p-cycle projects to a base p-cycle by the short-relation result. If x_j counts its type, the exact type equations are

    (p-1)x_j+x_(j-1)=n*t^2.

The only real solution is constant x_j=n*t^2/p (subtract the constant and cycle around). As n is coprime to p, a partition requires p|t^2.

## New sufficiency: an explicit positional sheet schedule

Let t=t0 be the minimum integer with p|t^2. It is odd and divides p; write s=p/t, so s divides t. Use sheet group Z_t. On Z_s make a directed multigraph with one outgoing edge of label d, for every d in Z_t, from each vertex x to x+d mod s. This balanced connected multigraph has an Euler circuit of length s*t=p. Let d_0,...,d_(p-1) be its labels, and let u_r be the cumulative sum before position r, computed mod t. The starting vertex can be zero. Then

    sum_r d_r = s*t*(t-1)/2 == 0 mod t,

so the lifted sheet path closes. For any fixed d the positions r with d_r=d have tails u_r covering each class mod s exactly once.

For each base oriented p-cycle (named by its repeated-step start), make t/s lifted cycles by starting on each element h of the subgroup s Z_t and taking successive sheet differences d_r. A given base arc is in exactly one base cycle at each position r. As r runs over all positions, the ordered sheet edges (h+u_r,h+u_r+d_r) cover all t^2 ordered pairs exactly once: fix d, the tails u_r+h sweep Z_t bijectively. This is a physical edge partition, not merely a signed or parallel-capacity solution.

Every larger t satisfying p|t^2 is a multiple of t0. To inflate any directed odd cycle by m further sheets, use all m^2 ordered pairs (x,y) in Z_m^2, assign alternating x,y to its first p-1 vertices and x+y to its last vertex. Every adjacent pair is a bijective linear coordinate pair, including the final wrap. Thus inflation preserves a partition. Necessity and sufficiency follow.

For p=9 and t=3, s=3, one label schedule is 0,1,0,1,0,1,2,2,2. Its cumulative residues give each of the nine physical ordered sheet pairs once. At p=25,t=5 the auxiliary graph is the complete looped 5x5 directed board. This is precisely the distinction between a squared capacity and a linear sheet count; a p-coloring with one color per sheet is overkill.

## Replay
Twenty-one odd lengths from 3 to 945 checked, including 9,25,27,45,49,63,75,81,125,225,243,315,625,729. For each, Hierholzer's algorithm returns the positional schedule, and every ordered sheet pair is checked individually. (For large carriers the arithmetic proof, not construction of the full Cayley board, certifies the base.)

```python
for p in [3,5,7,9,15,21,25,27,45,49,63,75,81,105,125,225,243,315,625,729,945]:
 t=1
 while t*t%p: t+=1
 s=p//t; assert p==s*t and t%s==0
 nxt=[0]*s; stack=[(0,-1)]; labels=[]
 while stack:
  v,d=stack[-1]
  if nxt[v]<t:
   e=nxt[v]; nxt[v]+=1; stack.append(((v+e)%s,e))
  else:
   stack.pop()
   if d>=0: labels.append(d)
 labels.reverse(); assert len(labels)==p
 pos=0; seen=set()
 for d in labels:
  for h in range(0,t,s):
   a=(h+pos)%t; b=(a+d)%t
   assert (a,b) not in seen
   seen.add((a,b))
  pos=(pos+d)%t
 assert pos==0 and len(seen)==t*t
```

Interpretation: one can embed the oriented difference board in a pair of tournaments by choosing arbitrary identical orientations on the remaining unordered pairs, then reversing exactly D. The p-cycle reversal distance attains the edge-count lower bound |E(D)|/p precisely in the saturated regime; equality would require each disagreeing arc reversed once and no other arc. For t odd, both comparison tournaments may be regular by taking an Eulerian orientation of the even-degree complement; no regularity claim for even t. This does not construct unsaturated near-packing upper bounds, nor resolve arbitrary triangle-flip distance.

The same structural contrast appears in the archived [sheet-count versus rank](https://github.com/eliottcassidy2000/math/commit/24fc75b20308af0721a0829d241741fbbdf1e047), [ghost-packing transport](https://github.com/eliottcassidy2000/math/commit/42f8ec929926d91c7519c81e8fcd989eecf7ea61), and [Ostrowski ladders](https://github.com/eliottcassidy2000/math/commit/f48c2d70050149ec4aec91c3e30e2a976a181ee0): a named spatial carrier can differ from its scalar budget. Only the positional sheet construction proves the saturation result here.

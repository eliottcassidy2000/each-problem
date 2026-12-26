# Corrected escape-atlas compression and the scaled-core spectator law

Transfer 549 from the [S323c corrected 59-row atlas](https://github.com/eliottcassidy2000/math/commit/cd69856c278e9b5fb2b152cc8de60ad3e3544647) and [close](https://github.com/eliottcassidy2000/math/commit/cac58b6c33368d80ac1f37641b3f624c15359a9a). S323c corrects the old 50-row count: the patched mask guard reveals nine additional survivors of the QPIN-41 filter. They all clear by denominator 48, with absolute rather than height-relative escape window. We independently verified the 59 listed rows, not that the archive's multi-billion-node scan finds every possible row. The following minimal-bank statements are for the fixed corrected atlas only.

## 1. Every literal atlas row and its two different witness banks

For row V and reduced phase a/q use clearance min_v ||va/q||. In the first half-circle it suffices to take 1<=a<=q/2. At clearance >=3/41, the 59 rows have the following least denominators, reproducing the source exactly:

q: 43,44,45,46,47,48
rows first covered: 27,1,23,2,2,4
rows covered at that q (whether or not first): 27,1,46,23,45,8.

Exactly 39 reduced phases with q<=48 have nonempty coverage; 249 row-phase incidences. Each such witness automatically gives >=1/12 (numerator at least 4, and q<=48). No row has a witness with denominator <=41 at the specified clearance. The 59 rows are distinct.

**Minimum denominator bank, q<=48:** exactly five denominators, uniquely {43,45,46,47,48}. The q44 row can be covered by other denominators. Direct mandatory rows (one-based source order) are row18 only q43, row34 only q45, row46 only q46, row5 only q47, row47 only q48. The five-denominator union covers every row. This permits independent numerator selection for each row, so it is not the same as a common bank of five fixed phases.

**Minimum fixed phase bank, q<=48:** nine phases, 44 minimum banks in the first half-circle. Every minimum bank uses exactly those same five denominators. One example:
10/43, 13/43, 20/43, 8/45, 3/46, 21/46, 4/47, 23/47, 5/48.
All 44 contain 13/43,8/45,21/46,23/47. Exact cover dynamic programming visits only 185 nonempty remaining-row masks. A simple direct lower certificate of nine disjoint owner sets (these are the *full* allowed first-half phase sets for the indicated rows, not merely selected witnesses):

| row | owner phases |
|---:|---|
|5|3/47,19/47,23/47|
|9|20/43,14/45,16/45|
|15|8/45,10/47|
|18|13/43|
|45|3/46,11/47|
|46|21/46|
|47|1/48,5/48,11/48,13/48,17/48,19/48,23/48|
|52|10/43,16/47|
|53|16/43,4/47,5/47,12/47|

No fixed phase can serve two rows in this distinguished set of nine; thus this physical packing certifies the minimum without reliance on a large integer program.

## 2. Unrestricted phase bank: sharp five, with sharp denominator cap 59

For any finite family of nonempty positive-integer speed sets bounded by B, the maximum of the minimum clearance on any *chosen subset of rows* is achieved at a reduced rational denominator <=2B. Indeed the union of their speeds gives a positive piecewise-linear distance envelope, with slopes ±v and no constant piece. A local maximum in (0,1) is at a triangular breakpoint (denominator at most 2v) or the intersection of opposing slopes (denominator divides v+w). This proves any real common witness on a group of rows can be replaced by a rational witness with denominator <=2B covering at least the same group, for any fixed threshold. Thus the finite search with B=55, q<=110 gives an exact minimum for real-valued times on the 59-row atlas. This theorem depends on the literal height B, unlike [the peer's primitive counterexample](https://github.com/eliottcassidy2000/each-problem/commit/19694b3b367104f7fe46aa59a2c4a1f1e9a395a0) to a height-independent denominator bound.

At threshold 3/41 the full phase search q<=110 realizes 205 nonempty masks, 33 inclusion-maximal masks, with minimum cover five (395 memoized residual states including zero). At threshold 1/12 the counts are 147 masks, 27 maximal, five phases (185 states). Independently a real-event sweep at the exact thresholds gives the same maximal masks and minimum, checking all event times and inter-event midpoints (3,001 and 2,933 points). A common five-phase bank working at **both** thresholds is:
```
21/46, 17/48, 15/59, 29/59, 8/45
```
The least possible maximum denominator of any five-phase bank at either threshold is precisely 59. At Q=58, even allowing all 58 denominations and individual numerators, minimum is six; at Q=59 it is five. Thus the sharp bank has a different optimization tradeoff than the original 43–48 escape window: there minimum was nine phases, here two extra denominator-59 phases can compress the whole bank to five. There is no claim that the same five phases certify other boards.

The individual actual maxima from all q<=110 have 30 distinct values; minimum 1/12, median 9/64, maximum 15/71 (two rows). Exactly four rows have actual maximum 1/12 (rows 47,48,49,59). Thus no common bank at any size can clear the entire atlas above 1/12.

## 3. The four 1/12 rows are an entire scaled-core arithmetic family

Let d>=3, g>=1, B_d={1,...,d-1,d+1} and v any positive integer not already in g B_d. Then
```
 if gd does not divide v:
        M(g B_d union {v}) = 1/d.
 if v = gd m:
        M(g B_d union {v}) = max(1/(d+2),m/(dm+R(d))),
        R(d)=least prime not dividing d.
```
The second formula is exactly [the all-order L-ladder theorem](https://github.com/eliottcassidy2000/each-problem/commit/f067d5b5f29c2feed653ec98f471ea2eaadaab50) after scaling by g. The first is new, and requires no high-speed limit.

For the consecutive core {1,...,d-1}, the d points 0,t,...,(d-1)t have all pairwise circular distances at least its minimum clearance. Uniform packing bounds this by 1/d, and equality requires exactly the regular d-gon. Its step is a unit residue, and the added d+1 runner has distance >=1/d at every such phase. Hence all maximizers of the scaled base are t=a/(gd) with gcd(a,d)=1. Set h=gcd(v,gd) and Q=gd/h. If Q=1 the additional runner kills every base maximum. If Q>1 we show there is an a with gcd(a,d)=1 and ||(v/h)a/Q||>=1/d.

For d>=6 we may restrict further to a unit modulo gd. Reduction onto the units mod Q is surjective (prime factor by prime factor), and v/h is a unit mod Q. Every Q>=2 has a unit with circular clearance >=1/6: odd Q use (Q-1)/2; 4|Q use Q/2-1; Q=2 use 1; Q=2 mod4 and Q>=6 use Q/2-2 (odd and coprime to Q), whose clearance is 1/2-2/Q>=1/6. Thus d>=6 is immediate. For d=3,4,5 the unit lower bounds already suffice except (d,Q)=(3,4),(3,6),(3,10),(4,6),(5,6). In these cases allow a nonunit of Q provided it remains coprime to d. Desired phase numerators r can be taken respectively 2,2,5,3,3 (all have clearance >=1/d). Solve a=(v/h)^(-1)r mod Q; this residue is coprime to gcd(d,Q) in every listed case and can be lifted to a coprime to d by CRT. Any lift modulo gd is permitted. This completes the proof for every d>=3.

In the atlas, the four tight rows share core 4 B_12={4,8,...,44,52}, with additional speed v=7,27,41,55 respectively. None is divisible by gd=48. Hence M=1/12 for every row, independently of any exact-M census. More generally every outsider speed not divisible by 48 retains that same maximum on this scaled core. Outsiders 48m give the prior plateau with active leg 5. This explains structurally why all four q48 rows pin the common phase-bank clearance at exactly 1/12. Independent replay of the scaled peak criterion: d=3..30,g=1..12,v=1..2gd, 72,072 cards, 672 divisible cases (every peak killed), remaining 71,400 peak survives; 68 small-d cases require nonunit a modulo gd but still gcd(a,d)=1, matching the exceptional distinction.

## 4. Exact replay data and a compact reproducible algorithm

Source atlas rows in order (first two columns original max speed / reported least denominator; remaining thirteen are speeds):
```
37 43 1 10 17 19 22 23 24 25 26 27 29 35 37
37 44 2 20 22 23 24 25 26 27 28 31 34 35 37
38 43 1 10 17 22 23 24 25 26 27 29 35 37 38
38 45 1 9 10 13 22 23 24 25 26 34 35 37 38
39 47 3 9 21 23 24 25 26 27 29 30 33 36 39
40 45 3 22 23 24 25 26 27 28 29 31 34 37 40
41 45 1 20 21 22 23 24 25 26 27 28 34 35 41
41 45 3 20 22 23 25 26 29 32 35 36 37 38 41
47 43 1 10 22 23 24 25 26 27 34 35 37 40 47
48 43 1 2 10 22 23 25 26 27 29 35 37 38 48
48 43 1 10 15 22 23 25 26 27 29 35 37 38 48
48 43 1 10 17 22 23 25 26 27 29 35 37 38 48
48 43 1 10 22 23 25 26 27 29 32 35 37 38 48
49 43 1 10 22 23 25 26 27 29 37 38 47 48 49
49 45 1 10 22 23 25 26 27 29 37 38 43 48 49
49 45 1 22 23 24 25 26 27 29 30 31 37 38 49
49 45 1 22 23 25 26 27 29 30 31 37 38 48 49
50 43 1 11 26 27 37 38 41 44 46 47 48 49 50
50 43 1 17 24 26 27 29 31 38 41 42 44 46 50
50 43 1 17 26 27 29 31 38 41 42 44 46 48 50
50 43 1 22 23 24 26 27 29 31 32 37 38 49 50
50 43 1 22 23 24 26 27 31 32 37 38 47 49 50
50 43 1 22 23 26 27 29 31 32 37 38 48 49 50
50 43 2 7 8 22 23 26 29 31 36 37 38 41 50
50 43 2 17 24 26 27 29 31 38 41 42 44 46 50
50 43 2 17 26 27 29 31 38 41 42 44 46 48 50
50 43 3 7 8 22 23 26 29 32 36 37 38 41 50
50 43 3 7 22 23 26 29 32 35 36 37 38 41 50
50 43 3 20 22 23 26 29 32 35 36 37 38 41 50
50 43 3 22 23 26 29 32 35 36 37 38 41 47 50
50 45 3 9 12 20 23 26 29 32 35 38 41 44 50
50 45 3 9 12 22 23 26 27 29 32 35 38 41 50
50 45 3 9 12 23 26 27 29 32 35 38 41 44 50
50 45 3 9 12 23 26 29 32 35 38 41 44 47 50
50 45 3 12 18 20 23 26 29 32 35 38 41 44 50
50 45 3 12 18 22 23 26 27 29 32 35 38 41 50
50 45 3 12 19 22 23 26 27 29 32 35 38 41 50
50 45 3 12 22 23 26 27 29 32 35 37 38 41 50
50 45 3 12 22 23 26 27 29 32 35 38 41 46 50
50 45 3 22 23 24 26 27 29 32 35 37 38 41 50
50 45 3 22 23 26 27 29 32 35 36 37 38 41 50
50 45 3 22 23 26 27 29 32 35 37 38 41 48 50
50 45 4 14 22 23 26 27 29 32 36 37 38 41 50
50 45 4 22 23 26 27 28 29 32 36 37 38 41 50
50 46 3 12 22 23 26 27 28 29 32 35 38 41 50
52 46 1 4 8 12 16 20 28 32 36 40 44 48 52
52 48 4 7 8 12 16 20 24 28 32 36 40 44 52
52 48 4 8 12 16 20 24 27 28 32 36 40 44 52
52 48 4 8 12 16 20 24 28 32 36 40 41 44 52
53 43 1 10 22 23 26 27 37 38 47 48 49 50 53
53 45 1 10 22 23 26 27 37 38 43 48 49 50 53
54 43 1 5 19 20 22 23 24 25 34 35 45 52 54
54 43 1 13 17 25 29 30 31 33 41 42 46 48 54
54 43 1 13 17 29 30 31 33 41 42 46 48 50 54
54 43 1 17 19 26 29 31 33 35 37 46 48 50 54
54 43 1 17 25 26 29 30 31 33 41 42 46 48 54
54 47 2 17 19 29 31 33 42 44 46 48 50 52 54
55 45 3 12 22 23 26 27 29 32 35 38 41 50 55
55 48 4 8 12 16 20 24 28 32 36 40 44 52 55
```

The following code accepts the speed arrays V (59 rows above, discard first two columns). It computes the coverage masks and exact minimum for any rational clearance p/q and denominator cap Q. Use BigInt masks (59 rows), and exact integer distance comparisons. Inclusion-dominated masks can be discarded for this minimum but not when counting 44 distinct minimal phase banks. The latter count was computed with the undominated **and dominated** distinct physical phases retained, memoized residual minimum cost, and collecting sorted phase index sets along optimal recursion, deduplicated. With Q=48 the disjoint-owner table independently proves the lower bound, so enumeration count is supplementary.
```js
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function bits(m){let n=0;while(m){m&=m-1n;n++}return n}
function solve(V,p,q,Q,compress=true){
 let P=[];
 for(let b=2;b<=Q;b++)for(let a=1;2*a<=b;a++)if(gcd(a,b)===1){
  let m=0n;
  for(let i=0;i<V.length;i++)if(V[i].every(v=>{
   let r=v*a%b;return q*Math.min(r,b-r)>=p*b
  }))m|=1n<<BigInt(i);
  if(m)P.push({m,t:a+"/"+b});
 }
 if(compress){
  let seen=new Map;for(let x of P)if(!seen.has(x.m))seen.set(x.m,x);
  P=[...seen.values()].sort((a,b)=>bits(b.m)-bits(a.m));
  let M=[];for(let x of P)if(!M.some(y=>(x.m&y.m)===x.m))M.push(x);
  P=M;
 }
 const owners=V.map((_,i)=>P.map((x,j)=>((x.m>>BigInt(i))&1n)?j:null).filter(x=>x!==null));
 const memo=new Map([[0n,[0,[]]]]);
 function f(U){
  if(memo.has(U))return memo.get(U);
  let own=null,best=[99,[]];
  for(let i=0;i<V.length;i++)if((U>>BigInt(i))&1n)
   if(own===null||owners[i].length<own.length)own=owners[i];
  for(let j of own){let z=f(U&~P[j].m);if(z[0]+1<best[0])best=[z[0]+1,[j,...z[1]]]}
  memo.set(U,best);return best
 }
 let full=(1n<<BigInt(V.length))-1n;
 let ans=f(full);
 return {minimum:ans[0],bank:ans[1].map(j=>P[j].t),states:memo.size};
}
```
The recurrence chooses any remaining row and considers every covering phase; it is exact by induction on the number of uncovered rows. For minimum cover no optimal solution requires a dominated coverage mask, since replacing it by a superset costs the same. The finite-denominator lemma makes this exact even for unrestricted real phases on these bounded cards.

The 59-row corrected atlas is a finite named family. The minimal five phases and universal scaled spectator law are not a proof of the all-height small-witness conjecture for arbitrary primitive speeds, and the peer's height-independent denominator counterexample is compatible with this theorem.

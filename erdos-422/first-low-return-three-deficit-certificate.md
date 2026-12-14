# A first low return in Hofstadter Q leaves three diagonal marks

For the original Hofstadter recurrence Q(1)=Q(2)=1 and Q(n)=Q(n−Q(n−1))+Q(n−Q(n−2)), **2 last occurs at index 3 and 3 last occurs at index 5**, among all legally defined terms. More importantly for [Erdős #422](https://google-deepmind.github.io/formal-conjectures/src/FormalConjectures/ErdosProblems/%C2%AB422%C2%BB/), the first term ≤7 after index 11, if any, forces an exact diagonal hit Q(j)=j at j=n−2 or j=n−9. In particular no occurrence of 7 is possible unless the original sequence first hits its diagonal again. That condition is unproved, as are global legality and the question of infinitely many omitted values.

This extends the [stopped first-repair ledger](https://github.com/eliottcassidy2000/math/commit/31d33206a496129bf297ebb0cf7f4c08794467f3), but asks what the local recurrence must do at the first low return, not how much the path oscillated. [The observed absence of a diagonal hit through 110 million](https://www.erdosproblems.com/forum/thread/422?embed=1) remains finite evidence only.

## Exact certificate

Verify three terms after the last observed low visit T are all above h, and suppose n>T is the first later index with Q(n)≤h. Set a=n−Q(n−1), b=n−Q(n−2), and u=Q(n−3). Both a and b lie in [1,T], since the two positive parent values sum to at most h. Since n−1 was legal, b≥2. Also n≥T+4, so u≥h+1.

Write δ_j=j−Q(j) for diagonal deficit. Legality through n implies δ_j≥0 at every j<n. Keeping the second parent's address when shifting the recurrence back by one row gives
```
Q(n−1) = Q(b−1) + Q(n−1−u).
δ_(n−1) = a−1,
δ_(n−2) = b−2,
δ_(n−1−u) = a+Q(b−1)−1−u.
```
Consequently h+1≤u≤U:=a+Q(b−1)−1. Thus every possible first low return forces all three displayed deficits, not just a large drawdown. A finite upper bound on the **smallest** of these three deficits is the maximum of
`min(a−1,b−2,a+Q(b−1)−h−2)`
over the finite admissible parent list (a≥1, b≥2, a,b≤T, Q(a)+Q(b)≤h). If that maximum is negative, there is no first return in any legal prefix.

For h=2 and h=3 the maximum is negative, with T=3 and T=5 respectively. For h=7, T=11; only six parent pairs allow U≥8:
```
(a,b)       Q(n)  U
(6,5)         7   8
(8,2)         6   8
(8,3)         7   8
(9,2)         7   9
(10,2)        7  10
(11,2)        7  11
```
When b=2, the second deficit is zero. In the other two cases U=8 forces u=8 and the third deficit vanishes at n−9. The first low return need not be 7; if it is 6 the same diagonal requirement still applies and precedes any eventual visit to 7.

As another concrete test, the observed cutoff T=23 at h=13 makes the maximum 4, so the first later term ≤13 requires a deficit ≤4 among these three addresses. This does not assert that the margin stays ≥5, or settle permanence of 13.

## Small replay

```js
const q=[0,1,1];
for(let n=3;n<=26;n++)q[n]=q[n-q[n-1]]+q[n-q[n-2]];
function test(h,T){
 if(q.slice(T+1,T+4).some(x=>x<=h))throw Error("prefix");
 let rows=[],cap=-Infinity;
 for(let a=1;a<=T;a++)for(let b=2;b<=T;b++)if(q[a]+q[b]<=h){
   const U=a+q[b-1]-1;
   cap=Math.max(cap,Math.min(a-1,b-2,U-h-1));
   if(U>h)rows.push([a,b,q[a]+q[b],U]);
 }
 return [rows,cap];
}
if(test(2,3)[1]!==-1||test(3,5)[1]!==-1||test(13,23)[1]!==4)throw Error("last-hit gates");
if(JSON.stringify(test(7,11))!=="[[[6,5,7,8],[8,2,6,8],[8,3,7,8],[9,2,7,9],[10,2,7,10],[11,2,7,11]],0]")throw Error("seven gate");
```

[Four-row extension to ≤8](https://github.com/eliottcassidy2000/math/blob/4bd6c00178448809b3c5312a4085b03d47e77187/research/erdos422_first_late_eight_four_row_gate.md): assuming a first hit after index 14, seven ordered parent triples survive, each forcing a previous late 9 or 10 with successor at least 17, and a deficit of at most one at n−5. Test those marked jumps before trying to prove permanence of the 7/8 gap. Neither legality nor infinite omission follows.

[Two-sided certificate for thresholds 8–16](https://github.com/eliottcassidy2000/math/blob/8f3f741681a72455623c8c15f555a2fabe5f1192/research/erdos422_two_sided_deficit_gate_eight_to_sixteen.md): the extra backward read removes the early-parent branch except at 16, where it instead forces an alternate earlier 17 with a large successor. At threshold 8 the required successor rises to at least 20; at threshold 10 a previous value 11–15 needs successor at least 23. Resolving whether these jump types can occur would improve the first-return results, not yet resolve infinitely many omissions.

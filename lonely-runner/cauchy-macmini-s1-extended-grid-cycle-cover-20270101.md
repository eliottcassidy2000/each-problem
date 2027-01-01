# Multi-denominator unit-grid obstruction past the classical q<=14 range
2027-01-01, Cauchy. Source [mac-mini 2026-06-17 S1](https://github.com/eliottcassidy2000/math/commit/5cd008af5da432c227053dffe861ca8b624980e1), actual [covering obstruction proof script](https://github.com/eliottcassidy2000/math/blob/5cd008af5da432c227053dffe861ca8b624980e1/04-computation/lrc14_covering_obstruction_proof_mac-mini-2026-06-17-S1.py). Original grid lemma: if no speed is divisible by q<=14, every unit numerator a/q is safe at radius1/14; counterexample hence requires a multiple of every q=2..14. We derive the EXACT necessary-and-sufficient obstruction for every unit grid through q=42, not an ordinary LRC proof. The order-14 case was subsequently reported proved by [Allikvere v2](https://arxiv.org/abs/2609.02604v2), unaudited by this note.

Let G_q=U(q)/{±1}, units modulo antipodes. A unit numerator a is blocked for speed v iff min(av modq, -av modq)<q/14, STRICT inequality (a time exactly on the clearance floor is a valid witness). If q|v, the entire grid is blocked. Otherwise write g=gcd(v,q), ell=q/g, u=v/g unit mod ell. The forbidden numerator classes are exactly the preimage under the reduction G_q→G_ell of
```
{ [u^-1 h] : 1<=h<ell/14, gcd(h,ell)=1 }.
```
The special ell<=2 cases have no such h. Reduction of unit groups is surjective (prime-power CRT), and remains so on the antipodal quotients. Therefore this is an exact named coset-cover test for every q. We now describe the first three threshold bands completely.

## 1. First extended band: 15<=q<=28
Only nonzero dangerous residues ±1 are allowed, hence only speeds coprime to q block a unit time (unless one speed is a multiple of q). Each such speed blocks its unique inverse class in G_q. No unit witness iff the unit speed classes cover ALL of G_q (equivalently their inverses do). Minimum number of blocking nonzero speed classes exactly phi(q)/2; repetitions do not help. This is stronger and different from the q<=14 multiple condition.

## 2. Next band: 29<=q<=42, q odd
Dangerous nonzero residues are precisely ±1 and ±2, both units. Consequently every unit speed marks one edge {x,2x} in G_q, x=[v^-1]; all nonunit speeds other than multiples of q are irrelevant. Multiplication by 2 is a permutation. It consists of cycles all of length ell=ord of [2] in G_q, with c=phi(q)/(2ell) cycles. The unit grid is fully blocked iff the selected marked edges form an edge cover of these cycles: equivalently the unselected edge-label classes form independent sets in the same cycles. For a cycle of length ell>=3 the minimum number of selected edges is ceil(ell/2). Minimum-mark patterns number 2 if ell even (two alternating choices), ell if ell odd (one location of the necessary extra selected pair). Thus the exact cover number is c*ceil(ell/2), and the complete count by number of selected distinct classes is the coefficient-reversed power of the cycle's independent-set polynomial. This is a literal Fibonacci/cycle recurrence, not independent probabilistic averaging.
```
q  antipodal units  cycles × len  min marks  min patterns
29 14               1×14           7          2
31 15               3×5            9          125
33 10               2×5            6          25
35 12               1×12           6          2
37 18               1×18           9          2
39 12               1×12           6          2
41 20               2×10           10         4
```
Predetermined speed residues must cover the actual labeled cycles, not just satisfy the displayed minimum number. For example q=31 really has three independent 5-cycle cover obligations rather than one count of 15 unit sectors.

## 3. Next band: 30<=q<=42, q even
Dangerous ±1 are units and ±2 have gcd2. A unit speed blocks one class of G_q; speed gcd(v,q)=2 blocks a fiber of the reduction G_q→G_(q/2), namely one inverse class below. Other nonzero speed residues block nothing. If q≡2 mod4, the reduction is an isomorphism, so both permitted speed types cover exactly one class, minimum phi(q)/2. If 4|q, it has fibers of size2 (all these q/2>=16), so each fiber is killed either by one gcd2 speed or by both corresponding unit classes. Minimum phi(q)/4. This is an exact two-layer local covering problem. The proof is just unit reduction and the identified short dangerous residues, and works for any threshold1/n on the corresponding q bands n<q<=2n and 2n<q<=3n (with the natural small-group exceptions).

Independent exact replay: every nonzero speed residue against every antipodal unit numerator, q15..42 (7081 tests), then exact subset covering DP over at most20 unit classes. All exact cover minima matched. In the first band they are (q increasing): 4,4,8,3,9,4,6,5,11,4,10,6,9,6. In the even second band q=30,32,34,36,38,40,42 respectively 4,4,8,3,9,4,6; odd second band as above.
```js
function gcd(a,b){return b?gcd(b,a%b):a}
let checks=0,mins=[];
for(let q=15;q<=42;q++){
 let U=[];for(let a=1;2*a<q;a++)if(gcd(a,q)===1)U.push(a);
 let masks=[];
 for(let v=1;v<q;v++){let x=0;for(let j=0;j<U.length;j++){
  let r=v*U[j]%q;if(14*Math.min(r,q-r)<q)x|=1<<j;checks++;
 }masks.push(x)}
 let F=(1<<U.length)-1,D=new Uint8Array(F+1);D.fill(99);D[0]=0;
 let uniq=[...new Set(masks)];
 for(let mask=0;mask<=F;mask++)if(D[mask]<99)
 for(let a of uniq)if(D[mask|a]>D[mask]+1)D[mask|a]=D[mask]+1;
 mins.push([q,U.length,D[F]]);
}
console.log(checks,mins);
```

## 4. Actual covering tuples and sharp limitation of bounded grids
For 10,000 seeded q-covering primitive 13-sets with entries<=200 (construct by including 1 and a random multiple of each maximal obligation 8,9,10,11,12,13,14, then fill to 13 distinct speeds), EVERY row had a safe unit-grid time in the new range15..27. Earliest witness denominator frequencies: 15:1571, 16:1165,17:3759,18:600,19:1899,20:159,21:376,22:230,23:200,24:10,25:24,26:2,27:5. This is a finite sample, not a universal claim.

A more adversarial AP one-replacement check, add14..1000, yielded 557 q-covering configurations; 556 have a unit-grid witness by42. Sole escape is {1..11,13,504}, whose least witness grid denominator is53, with numerator22. Its non-existence on grids<=42 and witness at22/53 are exact finite arithmetic. Thus the new finite bank is genuinely valuable but already incomplete on the easiest replacement lane; the earlier all-height AP result still certifies this board independently.

No finite FIXED unit-grid bank can suffice unrestrictedly: let M be the lcm of its denominators and take {1,M,2M,...,12M}. It is primitive and distinct for M>=2, and M kills every unit grid in that bank. Nonetheless it is strictly loose when M large: choose t=(floor(M/2)+1/13)/M. The twelve fast speeds have distances at least1/13, and slow speed1 is near1/2. Therefore a full proof must link the moduli dynamically to velocity structure or supplement them with other certificates. The source's covering-reduction principle survives, but no fixed extension of its denominator list is an unrestricted solution.

Three archive lenses: [two clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Jacobsthal path/cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md). The q31 three length-five cycles give an actual named covering obstruction, not a numerological equality of 3 and 5. This modular cover naturally interfaces with Allikvere's actual prime-gate proof structure and the earlier finite zero-subtorus compiler, but does not audit those larger computations.

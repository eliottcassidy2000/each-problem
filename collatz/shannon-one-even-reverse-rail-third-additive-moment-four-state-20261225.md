# Exact third additive moment of the one-even Collatz reverse rail

25 Dec. Direct extension of [the reverse rail](https://github.com/eliottcassidy2000/each-problem/commit/b9797ba10f6000577a86d2f433fd0d68383ce306), [Fermat's sharp additive cover and pair energy](https://github.com/eliottcassidy2000/each-problem/commit/e7821dc920916714333ffc97afa48c3c75a9574a), and the [nonlinear exponent-deck cover](https://github.com/eliottcassidy2000/each-problem/commit/89dc7fcc8420050cad68671b93e579b9ee3406e5). This result concerns additive sums of the physical **endpoint residues**, not nonlinear exponent coordinates.

Set A=3^h, B=2^(h+1), h≥2, and d_t=2^t3^(h−t), t=0,...,h. Let D_n be the endpoint residue deck modulo A^n for n blocks. Let E_3(n) count ordered pairs of triples of D_n with equal sum modulo A^n. For h≥5 define
```
L = 6h³+9h²+4h+1
M_h = [[L,       6h−4,   0,     0],
       [18h−12,  18h+9,  9h−3,  0],
       [27,      27,     12,    3],
       [30,      27,     12,    3]]
```
Then **E_3(n)=e₀ᵀ M_h^n 1** exactly. The states are absolute arithmetic carries, not valuations alone. The Perron eigenvalue gives the exact depth growth rate because the matrix is irreducible with positive diagonal. At h=5 the first three values are 1,022, 1,023,606, 1,022,223,246. The first carry threshold is three rather than eight as in the two-letter forward rail.

## Proof of finite carry transfer

A reverse endpoint has expansion sum_{i=0}^{n−1} A^i B^(−i−1) d_{t_i} modulo A^n. At a named digit, let Δ be the difference of two sums of three d_t's. Read from low to high. Starting with k=0, allow integer transition k'=(Bk+Δ)/A exactly when divisible; weight counts ordered pairs of triple-digit choices yielding that Δ. All terminal carries are allowed, because comparison is modular. Thus the transfer is exact. The sign reflection k↦−k permits folding to absolute values if weights to both signs are summed.

The magnitude bound is 3(A−2^h)/(A−B); starting zero the carry never exceeds this. For h≥4 it is <4 (equivalent to 5·2^h<3^h), giving four absolute states 0 through 3. For h=2,3 a slightly larger envelope works; their reachable states and matrices below are checked directly by the same finite transition.

To certify the entries for **all** h≥5, compute each signed transition count by a second, internal base-3 digit transfer. If u_t,v_t are the numbers of occurrences of digit t in the two ordered triples, the relation is sum (u_t−v_t)d_t +Bk=Aj. Start c=2k with occupancy totals p=q=0. At t=h,h−1,...,1 choose u≤3−p, v≤3−q. Require 3|(c+u−v), replace c by 2(c+u−v)/3, and add u,v to the totals. Weight is binom(3−p,u)binom(3−q,v), selecting the named tuple slots. At final t=0 all unassigned slots take d_0, giving output j=c+(3−p)−(3−q). This is simply repeated division by 3 of the exact equality; no numerical root test.

For k∈[−3,3], every internal carry |c|≤6 by induction. An occupancy-changing step can occur at most six times. Between any two such steps there is at most one occupancy-zero step with nonzero carry: if c is divisible by 3 and nonzero in [−6,6], then its replacement is ±2 or ±4, not divisible by 3. The only remaining steps are weight-one self-loops at c=0 and fixed occupancy totals. Erase these loops. Each remaining path has length ≤13 and at most seven insertion slots for idle runs. Thus each transition count, as function of h, is an integer-valued polynomial of degree ≤6 for h≥14 (paths with no idle slots have ceased). The proposed entries have degree ≤3. Checking h=14,...,20 by exact internal DP proves identity for every h≥14, and h=5,...,13 handles the finite exceptions. The following replay checks 3,264 signed entries, including zeros outside the output band. No extrapolation from numerical interpolation is used.

```js
function row(h,k){
 let S=new Map([[String([2*k,0,0]),1]]), C=[[1,3,3,1],[1,2,1],[1,1],[1]];
 for(let t=h;t>=1;t--){
  let N=new Map;
  for(let [key,w] of S){
   let [c,p,q]=key.split(",").map(Number);
   for(let u=0;u<=3-p;u++) for(let v=0;v<=3-q;v++){
    let z=c+u-v;if(z%3)continue;
    let j=String([2*z/3,p+u,q+v]);N.set(j,(N.get(j)||0)+w*C[p][u]*C[q][v]);
   }
  }S=N;
 }
 let out={};for(let [key,w]of S){let[c,p,q]=key.split(",").map(Number),j=c+q-p;out[j]=(out[j]||0)+w}return out;
}
for(let h=5;h<=20;h++){
 let E=[{"-1":3*h-2,0:6*h**3+9*h**2+4*h+1,1:3*h-2},{"-1":18,0:18*h-12,1:18*h-9,2:9*h-3},{0:27,1:27,2:12,3:3},{0:30,1:27,2:12,3:3}];
 for(let k=0;k<=3;k++){let X=row(h,k);
  for(let j=-25;j<=25;j++)if((X[j]||0)!==(E[k][j]||0))throw Error("transition");
 }
}
```

For h=2,3,4 the folded reachable matrices are respectively
```
[[93,8,0,0,0,0],[24,27,15,0,0,0],[0,24,60,3,0,0],[0,1,16,60,3,0],[0,0,0,60,18,3],[0,0,0,3,18,60]]
[[256,14,0,0],[42,51,24,0],[9,81,12,3],[3,42,141,9]]
[[545,20,0,0],[60,81,33,0],[27,27,12,3],[12,117,18,3]]
```
Rows from the same internal DP (h=2 has reachable absolute states 0,...,5; h=3,4 have 0,...,3). Independently enumerated every triple sum modulo A^n for h=2,...,5, n≤3; all twelve depth panels agree. For h=2 the first three moments are 101, 9,921, 966,741, already not powers of the first value.

The key distinction is physical arithmetic carry versus the nonlinear exponent deck: the latter changes digit units as the parent changes and does not inherit this constant matrix. The carry formula is an exact finite-precision collision count, not an orbit-descent result.

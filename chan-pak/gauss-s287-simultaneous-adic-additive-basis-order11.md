# Correlated 2/13-adic reset: the sharp simultaneous additive order is eleven

**Status:** all-depth simultaneous additive surjectivity in the stated completion model, using the literal finite physical approximation of [S287 reset](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session287_padic_cores_20261112/reset/PROOF.md). Does not supply a physical operation adding these observables as a single Hamiltonian count.

Let K be the paired image of the same binary end-address (x,y) under (Phi_13, Psi_2), in Z_13 × Z_2, with the second coordinate divided by 128 exactly as in the source. S287 proved that the separate projections have additive basis orders three and two. They share a four-branch address, not independent prime choices.

**Theorem.** The minimal number of summands from K needed to fill Z_13 × Z_2 is 11. In particular eleven length-2r physical seed words suffice to match any specified pair of normalized residue sums modulo (13^r,8^r), for every r>=1; ten cannot even do so at the first paired digit.

## 1. Root and next-layer alphabet on the literal product group

Use G=Z/13 × Z/8. The outermost address pairs 00,01,10,11 have simultaneous root outputs

 R=[(0,0),(3,7),(11,5),(5,4)].

For a summand whose first pair is state i=0,1,2,3, the variable part of any subsequent paired digit, after factoring the common prime-wise units, has alphabet

 D_i={(0,0), (a_i,5), (b_i,7), (a_i+b_i mod13,4)},
 a=[11,2,11,2], b=[3,3,7,7].

Indeed in the 13 coordinate the stable first derivatives are (A+D y_0,B+D x_0) modulo13 from the source. In the normalized 2 coordinate the bilinear coefficient vanishes modulo8, so the stable digit pair is (5,7). The cross term between two new bits only contributes beyond the current digit for depth>=1. Prime-wise unit factors (q/13)^t and (q/8)^t are both units and preserve surjectivity of a sumset on G. Known prefixes supply a fixed paired carry and are retained.

## 2. Exhaustive finite certificate at the paired roots

Since the additions commute in G, for s summands it suffices to enumerate the nonnegative multiplicities c_0+...+c_3=s. For each compute root sum sum c_i R_i and derivative sumset sum c_i D_i. Call a root stable if at least one multiplicity vector produces it and has a derivative sumset of size104.

The complete counts are:

|s|root residues|stable root residues|max derivative sumset|
|---:|---:|---:|---:|
|1|4|0|4|
|2|10|0|15|
|3|20|0|32|
|4|34|0|61|
|5|51|0|96|
|6|68|14|104|
|7|83|61|104|
|8|94|88|104|
|9|100|99|104|
|10|103|103|104|
|11|104|104|104|

In particular exactly (0,3) is missing at ten root choices. Here is a complete short replay of the decisive finite certificate (the upper certificate uses 364 multiplicity vectors at 11, not an unbounded depth search).

```js
const R=[[0,0],[3,7],[11,5],[5,4]];
const a=[11,2,11,2], b=[3,3,7,7];
const D=a.map((x,i)=>[[0,0],[x,5],[b[i],7],[(x+b[i])%13,4]]);
const enc=(x,y)=>8*x+y;
function plusSet(S,W){
  const T=new Set();
  for(const z of S) for(const [x,y] of W)
    T.add(enc((Math.floor(z/8)+x)%13,(z%8+y)%8));
  return T;
}
function certificate(s){
  const roots=new Set(), stable=new Map();let max=0;
  for(let i=0;i<=s;i++)for(let j=0;j<=s-i;j++)
    for(let l=0;l<=s-i-j;l++){
      const C=[i,j,l,s-i-j-l];let x=0,y=0,S=new Set([0]);
      C.forEach((c,t)=>{
        x=(x+c*R[t][0])%13;y=(y+c*R[t][1])%8;
        for(let u=0;u<c;u++)S=plusSet(S,D[t]);
      });
      let z=enc(x,y);roots.add(z);max=Math.max(max,S.size);
      if(S.size===104)stable.set(z,C);
    }
  return {roots,stable,max};
}
const ten=certificate(10), eleven=certificate(11);
if(ten.roots.size!==103||ten.roots.has(enc(0,3)))throw Error("lower");
if(eleven.stable.size!==104)throw Error("upper");
```

All smaller summand sets are subsets of the tenfold set because the zero address belongs to K. This establishes the lower bound, irrespective of lifting behavior.

## 3. From the root certificate to every depth

Given an arbitrary paired target, use its root digit to select a stable 11-state multiplicity vector. Choose the corresponding ordered outermost addresses. At each later depth, subtract the digit pair of the current prefixes. The next address bits of the 11 summands range independently and give exactly the derivative sumset from that same stable root tuple, multiplied by the two common units. It is all G, so at least one next-bit choice achieves the required digit at both primes simultaneously. Induct forever. The address series converge in both fields, and the nested congruences prove equality of the target sum in the product. This is not a finite-residue extrapolation: the derivative alphabet is stable at every depth by its explicit formula.

At finite depth r stop the lift and use the source's uniform physical precision theorem with n=2r in every word. The eleven physical response pairs match any prescribed normalized residue pair, on eleven tournaments of size 10r+13 (plus their source counts and zero baselines where required). No single tournament for the summed observable or its prescribed absolute target is produced.

## Lateral sources and consequence

- [S144](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S144.md): escaping sheets versus invariant slices; here individual prime surjectivity is an insufficient projection of the stable joint fiber.
- [S50](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S50.md): signed cell holonomy needs actual marked-parent action; here the outermost address fixes the stable derivative palette and cannot be dropped.
- [S194](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S194.md): two-sided dyadic returns and finite width windows; joint digit fullness is a distinct local resource, not absolute width or count renewal.
- [Peer norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09): full local quotient and hidden index differ; our minimum eleven is much larger than the individual orders 2,3 and even the information-theoretic lower bound ceil(log_4 104)=4. The actual shape of the correlated root palette gives the sharp obstruction.

Next constructive target: realize these eleven *correlated* sums with a bounded physical carrier and controlled absolute baseline, or find a different compatible address family with a smaller joint additive order. CRT and formal addition alone do not establish Chan–Pak.

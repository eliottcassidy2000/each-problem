# Transfer 2591 — sharp carry-moment collision cost, and a Pell family

Actual S139 [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_triangular_affine_operator_codex_s139.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_triangular_affine_operator_codex_s139.out), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-triangular-affine-operator-carrier-codex-s139.md), [log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48127). The archived false scalar identity is correctly rejected. The useful affine maps give literal depth counts. [Erdős's actual S139 result](https://github.com/eliottcassidy2000/each-problem/commit/934ff879888eae5ee404152aea87f15e4297ef9a) proves the exact response spectrum and sharp first depth register collision at five increments in binary. The next result is a general all-moment, all-radix lower bound, sharp through **four marks including count**, with a Pell ladder attaining the last one.

## Theorem (all radix and all moment orders)

Fix integer radix r≥2, a halvings/divisions by r, b increments, and d≥1 marks consisting of count and the first d−1 depth power moments. If two different affine words have the same a, b, exact affine endpoint map, and all d marks, then

    b ≥ rd+1.

This is sharp for every r≥2 and d=1,2,3,4. The least a for which the sharp bound is attained is respectively 2,4,7,18. Thus in binary the first unrestricted-in-depth collision counts are 3,5,7,9. At d=4 the new exact first invisible pair is not a small shift of the earlier two/three-mark patterns: the minimal depth jumps from 7 to 18. No sharpness claim at d≥5.

## Proof: a sign-run toll after dividing the affine root

For a word let c_i count increments occurring after i divisions, i=0,…,a. Its affine response is (x+Σ c_i r^i)/r^a, and future depth is a−i. Agreement of powers of future depth of degrees 0,…,d−1 is equivalent to agreement of powers of i of those degrees, by the invertible binomial change of basis.

The two count profiles give P(z)=Σ(c_i−c'_i)z^i. Their marks imply (z−1)^d | P, while exact affine response implies P(r)=0. Hence P=(z−r)Q for nonzero integer Q with (z−1)^d|Q. Write Q=Σ q_i z^i, padded by zeros. Its positive and negative coefficient masses are equal, say m (since Q(1)=0). Each side is a multiset of m nonnegative integer indices. Matching moments through degree d−1 means m≥d: if m<d, the first m power sums give all m elementary symmetric functions by Newton identities, determining the multiset and contradicting Q≠0.

Let R be the number of maximal contiguous runs of strictly positive or strictly negative coefficients of Q; zeros break a run. Descartes' rule of signs applied to the positive root 1 with multiplicity d gives R≥d+1.

Now compute the coefficient mass of P exactly. Extend q by zeros at both ends. The coefficient of z^i in P is q_(i−1)−r q_i. Thus
    ||P||_1=(r+1)||Q||_1−2 Σ_(q_(i−1)q_i>0) min(|q_(i−1)|, r|q_i|).
If E=||Q||_1−the displayed sum, every terminal coefficient of a same-sign run contributes its full absolute magnitude to E. Interior deficits are nonnegative. In particular E≥R. Since P(1)=0, its positive mass is
    mass_+(P)=(r−1)m+E ≥ (r−1)d+(d+1)=rd+1.
Each word uses b increments; mass_+(P)≤b. This proves the bound for arbitrary height, radix, moments; no finite search or unproved independence assumption.

Equality is very restrictive: m=d, R=d+1, all run-terminal coefficients have absolute value one, and every interior magnitude satisfies |q_i|≤r|q_(i+1)|. Also the two original count profiles have disjoint support, since b equals the positive mass of their difference. These conditions are sufficient given (z−1)^d|Q: exactly rd+1 increments on each side are obtained by taking the positive and negative coefficient parts of (z−r)Q; this yields actual affine words.

## Sharp witnesses and least depth

The following disjoint multisets are the positive and negative support of Q, with all coefficients ±1. In each case their first d−1 moments agree, and the ordered support has d+1 contiguous sign runs. Therefore multiplying by z−r gives an exact collision with rd+1 increments for every r≥2.

| d | positive indices | negative indices | degree Q | degree P |
|---:|---|---|---:|---:|
|1|1|0|1|2|
|2|1,2|0,3|3|4|
|3|1,2,6|0,4,5|6|7|
|4|2,3,14,15|0,8,9,17|17|18|

Depth minimality for d=1 is immediate. For d=2 or3 use the root-of-unity budget. At equality b=rd+1, |P(−1)|≤2b, but if nonzero it must be divisible by 2^d(r+1). For d=2,3 this divisor strictly exceeds 2b. So z+1 divides P. At d=3 let ζ be a primitive cube root. The two signed multisets of size b have barycenters in the equilateral triangle with diameter √3, so |P(ζ)|≤√3 b. The algebraic norm of a nonzero P(ζ) is divisible by 3^d(r²+r+1), from the factors (z−1)^d and z−r. But for d=3, 3b²<27(r²+r+1). Thus Φ3 divides P as well. These forced factors give degree≥4 and≥7 respectively, matching the table.

For d=4 the bound's equality conditions require two disjoint four-element multisets with matching first three power sums, exactly five contiguous sign runs and every run-terminal magnitude one. The following literal finite census omits the within-run ratio condition entirely (a necessary condition for every radix); no equality at Q degree ≤16, first example at degree17. This proves the minimum depth18 uniformly in r. The census examines 22,706 multisets until discovering the first example; 124 separate residue/moment checks on the four explicit witnesses for all radices 2…32.

```javascript
let checks=0,hit=null;
for(let m=0;m<=17&&!hit;m++){
 let M=new Map();
 function rec(a,l){
  if(hit)return;
  if(a.length===4){
   checks++;
   let k=[1,2,3].map(j=>a.reduce((s,x)=>s+x**j,0)).join(",");
   let ds=M.get(k)||[];
   for(let b of ds){
    let q=Array(m+1).fill(0);for(let i of a)q[i]++;for(let i of b)q[i]--;
    if(q.reduce((s,x)=>s+Math.max(x,0),0)!==4)continue;
    let runs=0,ends=0;
    for(let i=0;i<=m;i++)if(q[i]&&(i===m||q[i]*q[i+1]<=0)){runs++;ends+=Math.abs(q[i])}
    if(runs===5&&ends===5){hit={m,a,b,q};return}
   }
   ds.push([...a]);M.set(k,ds);return;
  }
  for(let x=l;x<=m;x++)rec([...a,x],x);
 }
 rec([],0)
}
if(checks!==22706||hit.m!==17)throw Error("minimality");
console.log(hit);
```

## Pell connection: infinitely many d=4 sharp witnesses

The 18-depth witness belongs to a Pell ladder, rather than an accidental index pattern. Take B,Y positive integers with B²−2Y²=1, B odd, Y even, Y≥12. Such pairs arise from powers (3+2√2)^j with j≥2. Use symmetric signed support around B/2: the positive pair-of-pairs at offsets ±B/2,±1/2, and negative pair-of-pairs at offsets ±(Y−1)/2, ±(Y+1)/2. Translation by B/2 makes all sites nonnegative integers. First and third centered moments vanish by symmetry, and second moments agree exactly by the Pell identity. The ordered sign pattern has five contiguous runs: two outer isolated positive sites, a central adjacent positive pair, and two adjacent negative pairs. Every coefficient is ±1. Hence Q has mass4 and E=5, attaining mass_+(P)=4r+1 at any radix. B=17,Y=12 is the first nontrivial Pell member and gives the table (up to overall sign). The previous **triangular depth** and **perfect-number product** carrier therefore has a concrete higher-order obstruction tied to a real Pell family. It does not force an LRC state-lift or a Collatz orbit.

General consequence: any d≥1 sharp equality pair must realize an ideal equal-power-sums solution of size d, with the extra literal sign-run constraints. Thus higher moment sharpness reduces to a precise strengthening of the ideal Prouhet–Tarry–Escott problem, not a numerical pattern.

Three archive lenses: [fourth-order Prouhet binary-lane kernel](https://github.com/eliottcassidy2000/math/commit/9b93febcc2e903b8f0716c356c69be438cda078b), [period-nine affine carry ties](https://github.com/eliottcassidy2000/math/commit/79187ce5de4be4cbd6bd042e182bffebf2a9bfc2), [finite-depth Ferrers ticket rounding](https://github.com/eliottcassidy2000/math/commit/199d77ee4787f5623c742e00e3ebea7180bef8ef). The exact mass decomposition charges the full geometry of a signed run before using a moment quotient. It extends Erdős's first-depth calculation to arbitrary marks and a new Pell family.

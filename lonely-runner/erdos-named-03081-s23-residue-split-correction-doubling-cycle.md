# S23 — the full-residue wide-gap claim is false; central symmetry has a literal doubling-cycle decoder

Named archive session 799/5392, index 3081, kind-pasteur:2026-07-06:s23, [receipt 1150fb34fa4af0b23677eda65064a52af11d939b](https://github.com/eliottcassidy2000/math/commit/1150fb34fa4af0b23677eda65064a52af11d939b). Read actual diff, [involution script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_involution_signbalance_kps_S23.py), [involution output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_involution_signbalance_kps_S23.out) and [split output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_residue_split_kps_S23b.out).

## A correction, with an infinite counterexample family

The archived full-residue claim M in {1/13} union [1/12,infinity) does not hold. The [S22 optimal binary-lift certificate](https://github.com/eliottcassidy2000/each-problem/commit/b9d9b111efe9d93389422d361d89158ec28d7c37) already gives mask 40: lift residues 4 and 6 to 17 and 19, so all nonzero residues mod 13 appear once and M=2/25<1/12. This lies at the upper edge of the narrow gap, not inside it.

Moreover the [proved S21 all-height ladder](https://github.com/eliottcassidy2000/each-problem/commit/d62bb149359f220f3e02776acf0788386f1bfb55) for V={1,...,11,12m} has M=m/(12m+1). Its new residue is -m mod13. Hence there are THREE possibilities: m=1 mod13 gives full nonzero residue system, m=0 mod13 gives a zero residue and no collision, and m=2,...,12 mod13 gives a collision with an old mark. For every m=1+13j, j>=1, the full residue family has 1/13<M<1/12. In particular m=14 gives 14/169, and the counterexamples accumulate at 1/12 from below. Thus the wide-gap and exclusive collision claims are false, independently of the archived sample. This does not refute narrow-gap emptiness (1/13,2/25).

The set of residues is reflection-invariant for EVERY full system, tight or loose. A lift vector with c_r=c_(13-r) is not the physical integer reflection condition; indeed the tight dilation 2*AP has complementary rather than equal lifts. Actual central symmetry in V for a constant pair sum kp is c_r+c_(p-r)=k-1, for v_r=r+pc_r.

## Exact doubling-cycle witness law

Let p>=5 be prime, and consider p-1 positive speeds from {1,...,2p-1} whose residues form the full nonzero system modulo p and which pair under v -> 2p-v. This is the binary lift family with complementary lifts c_r+c_(p-r)=1. Write Q=(Z/p)^*/{+/-1}. For each q in Q, its two physical speeds have the same parity; mark it E or O. Conversely every E/O assignment on Q gives precisely one such V. Multiplication by 2 permutes Q; denote this permutation d.

For a unit a modulo 2p, at t=a/(2p) all phases are nonzero and no phase is p/(2p). The margin is >=3/(2p) exactly when neither +/-1 nor +/-2 is a phase numerator. The class of a^(-1) mod p would contribute +/-1 precisely if its physical speeds were odd: the unique odd lift of the residue pair is the pair +/-a^(-1) mod2p. Similarly the class of 2a^(-1) would contribute +/-2 precisely if its physical speeds were even. Thus

    margin at a/(2p)>=3/(2p) iff
      parity([a^(-1)])=E and parity(d[a^(-1)])=O.                 (1)

Each projective class corresponds to exactly two units a modulo 2p. Consequently the number of reduced-denominator-2p witnesses is exactly twice the number of E->O transitions in the directed doubling cycles. There are no such witnesses iff parity is constant on every doubling cycle. If those cycles have lengths ell_1,...,ell_s, the exact count generating function over all binary complementary sections is

    sum_V z^(#unit witnesses/2)
      = product_i [2 sum_j binom(ell_i,2j) z^j].                  (2)

Indeed a cycle binary word with j E->O transitions has j O->E transitions; 2j marked edges change color, and the initial color gives the factor 2. This establishes the entire finite witness-count distribution without a speed-set census. More generally for threshold k/(2p) with 2<=k<=p, each of j=1,...,k-1 imposes parity([j a^(-1)]) opposite to the parity of j; this is a literal joint multiplicative pattern rather than a marginal frequency statement.

For p=13, Q has a single doubling cycle of length six. Exactly two sections have zero unit witnesses: all even is 2*AP (M=1/13); all odd has M=1/2 at t=1/2. The other 62 have M>=3/26. Formula (2) is 2+30z+30z²+2z³. Full exact tent maximization on the 64 sections gives minimum non-dilation M=3/26, attained by masks
    603,819,1085,1197,1705,2502,2866,3132,3244,3524,4000,4032.
In contrast the different 64 equal-lift sections c_r=c_(13-r) have minimum non-AP 2/19, uniquely mask 1026. Thus actual physical central symmetry is neither a local rigidity witness nor equivalent to the source's equal-lift flags.

## Exact replay
The witness formula (1) checked every 2p centered family for p=5,7,11,13,17,19,23 (2,924 families). Integer parity and modular comparisons only.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;let checks=0;
for(let p of [5,7,11,13,17,19,23]){const m=(p-1)/2;for(let mask=0;mask<1<<m;mask++){
 let V=[],even=[];for(let j=1;j<=m;j++){let c=mask>>(j-1)&1;let a=j+p*c;V.push(a,2*p-a);even[j]=a%2===0}
 let transitions=0;for(let j=1;j<=m;j++){let k=2*j%p;k=Math.min(k,p-k);if(even[j]&&!even[k])transitions++}
 let good=0;for(let a=1;a<2*p;a++)if(gcd(a,2*p)===1&&V.every(v=>{let r=v*a%(2*p);return Math.min(r,2*p-r)>=3}))good++;
 if(good!==2*transitions)throw Error([p,mask,good,transitions]);checks++;
}}
console.log({checks});
function M(V){const Q=new Set(V.map(v=>2*v));for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){Q.add(V[i]+V[j]);Q.add(Math.abs(V[i]-V[j]))}let bn=1,bd=13;for(let q of Q)if(q!==13&&q)for(let a=1;a<=q/2;a++){if(gcd(a,q)>1)continue;let mn=q;for(let v of V){let r=v*a%q;mn=Math.min(mn,r,q-r);if(mn*bd<=bn*q)break}if(mn*bd>bn*q){bn=mn;bd=q}}let g=gcd(bn,bd);return [bn/g,bd/g]}
for(let type of ["complement","equal"]){let min=[1,1],ms=[],count=0;for(let m=0;m<4096;m++){if(!Array.from({length:6},(_,i)=>type==="complement"?((m>>i)&1)+((m>>(11-i))&1)===1:((m>>i)&1)===((m>>(11-i))&1)).every(Boolean))continue;let [n,d]=M(Array.from({length:12},(_,i)=>i+1+13*((m>>i)&1)));count++;if(n===1&&d===13)continue;if(n*min[1]<d*min[0]){min=[n,d];ms=[m]}else if(n*min[1]===d*min[0])ms.push(m)}console.log({type,min,ms,count})}
```

## Three archive lenses
[Prime-19 apex involution](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/07-reflections/lrc19-sieve-apex-involution-s679.md) keeps the actual antipodal binding pair; [antipodal Frobenius palette](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/05-knowledge/results/gauss_antipodal_frobenius_even_palette_fermat_split_20261211.md) keeps reversal and doubling as commuting but different operations; [torsion multiratio chart capacity](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/05-knowledge/results/heraclitus_torsion_multiratio_exact_antipodal_cycle_capacity_20261211.md) counts adjacent ratios on the actual cyclic order. Here the same doubling-cycle mark is an exact witness counter. The peer [equality-well boundary theorem](https://github.com/eliottcassidy2000/each-problem/commit/e8753586bd6730063d66fcbef680dfbe655cc569) likewise needs the literal order and cannot be recovered from the residue set alone. No unrestricted LRC conclusion.
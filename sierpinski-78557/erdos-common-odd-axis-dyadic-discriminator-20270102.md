# A common odd-axis bank distinguishes 78557 from all five smaller candidates

This is a projected **joint prime density discriminator**, not a proof of positive prime occurrence. It complements the team's signed-ratio cyclotomic capacity and [character-filtered Brun–Titchmarsh bound](https://github.com/eliottcassidy2000/each-problem/commit/cb556657354405dde9c6a76025d61f3f68feebc0). Independently checked the single-axis densities in collaboration (the broader Kummer-density framework is [Perucca, arXiv:0909.4806](https://arxiv.org/abs/0909.4806)); the important new comparison is to impose the SAME odd conductor bank on all six, including the known Sierpiński number.

Let k>1 be odd squarefree, h≥0 even, R=−2^h/k. For prime p not dividing 2k, denote by R_l and 2_l the l-primary projections in F_p^×. Fix a nonempty finite bank Q of odd primes, and for each q∈Q fix j_q≥1 and a unit phase t_q modulo q^j_q. The event A_Q is that v_q(ord_p 2)=j_q and R_q=2_q^(t_q) for all q∈Q. Its natural density is
D_Q=∏_q φ(q^j_q) q^(−3j_q)/(1−q^(−3)),
independent of odd squarefree k.

For a further named odd dyadic phase t modulo 2^j, the conditional density of v_2(ord_p 2)=j and R_2=2_2^t given A_Q has two branches:

| j | missing odd prime factor of k in Q | all odd prime factors of k in Q |
|---|---:|---:|
| 1 | 29/224 | 29/112 for k≡1 mod4; 1/112 for k≡3 mod4 |
| 2 | 1/14 | 1/56 |
| ≥3 | 1/(7·4^j) | 2/(7·4^j) |

These are fixed positive natural densities, not finite-height estimates.

## Proof and independence gate

Fix s_q=v_q(p−1)≥j_q and s=v_2(p−1)≥1. Put N=∏_q q^s_q and F=Q(ζ_(2^s N)). Frobenius fixes this field. For an odd prime q|N, the classes of 2,R and the relevant next cyclotomic root are independent mod q. Indeed if 2^u R^v times a root of unity were a qth power in F, adjoining a further root of unity in an abelian cyclotomic extension would give the real qth root of a rational number with a valuation not divisible by q unless q|u,v. Such a pure radical has degree q and is not normal, hence cannot lie in an abelian extension. The odd prime dividing k and the prime 2 force q|v,u respectively. After removing these, the next cyclotomic step is independent. Kummer induction gives both full q^s_q coordinates and the independent q-step. CRT over distinct odd axes and Chebotarev give φ(q^j_q)/q^(2s_q) conditional on exact s_q. The exact valuation stratum has density q^(−s_q). Sum the geometric tail to obtain D_Q, with omitted tails bounded by the progression p≡1 mod q^S.

The dyadic radical degrees and the added dyadic cyclotomic step are powers of 2 over the same F. The other radical and additional cyclotomic extension has odd degree over F. They are finite Galois extensions, degrees coprime, hence linearly disjoint. In particular conditioning on the **named odd relative phases**, not only on p≡1 mod N, does not change the dyadic Frobenius count in each fixed stratum. The pure exact-s distribution before applying those counts is 2^(−s), independent of odd s_q by CRT. The relative phase conditions are conjugacy stable (common unit scaling of the Kummer coordinates). Summing exact-s etc. is justified by the vanishing upper density of progressively deeper congruence tails.

If a prime divisor of k is missing from Q, its valuation in F is unramified, forcing the R coordinate independent throughout. At s=1, quadratic radicals 2,R and −1 give X,Y uniform independently mod2, even after imposing the next cyclotomic sign. The named j=1 contribution is 2^−1·1/4=1/8. At s=2, p≡5 mod8, so X is odd and independent Y uniform mod4; j=2 contributes 1/16 per named phase. At s≥3, sqrt(2) already lies in F. The classes sqrt(2),R,ζ_(2^s) are independent modulo squares: use the missing k-prime valuation, then the abelian-extension obstruction to a real fourth root of 2, then the next cyclotomic step. Thus X uniform even mod2^s, Y uniform over all residues, independently conditional on exact s. For a fixed j≤s−1 there are φ(2^j) choices of X and exactly one Y=tX. The total from s≥max(3,j+1) is Σ_s 2^(j−3s), giving respectively 1/224,1/112,1/(7·4^j). Add the exceptional s=1,2 pieces.

In the complete-conductor case, p≡1 mod k, and quadratic reciprocity gives (−k/p)=−1 at s=1 iff k≡1 mod4, and +1 at s≥2. At s=1 the base 2 is nonsquare on half of those primes; an odd phase succeeds precisely when the two quadratic signs agree, hence contribution 1/4 if k≡1 mod4 and zero otherwise. At s=2 base 2 is nonsquare but R is square, so no j=2 odd phase is possible there. At s≥3 both sqrt(2) and sqrt(R) lie in F. Their classes and ζ_(2^s) are independent modulo squares. Otherwise enlarge by roots of unity, and a real fourth root of the positive rational |2^u R^v| with an odd valuation would lie in an abelian extension: impossible (the real field of a fourth root of a nonsquare rational has nonreal conjugates). Then u,v must be even and the remaining odd cyclotomic root cannot be square in F. Both X,Y independently range over the even residues conditional on exact s; hence the high-s contributions are exactly doubled. This proves the table. (For odd h the exceptional s=1 branch swaps and the complete-conductor j=2 density becomes 1/7; the table here deliberately uses even h.)

## A single common two-axis discriminator

The exact factor table is

| k | support |
|---:|---|
| 21181 | 59,359 |
| 22699 | 22699 |
| 24737 | 29,853 |
| 55459 | 31,1789 |
| 67607 | 67607 |
| 78557 | 17,4621 |

Take Q={17,4621}, **the same bank for every k**; all five smaller candidates have an odd factor outside this bank. Only 78557 is in the complete-conductor branch and 78557≡1 mod4. The ratios of its named conditional densities to any candidate are 2 at j=1, 1/4 at j=2, and 2 thereafter. This persists when requiring actual positive-depth odd-axis relative phases, not merely congruence membership. In particular choosing j_q=t_q=1 on both odd axes gives D_Q=1/6556986741. With j=2,t=1, the full joint densities are 1/367191257496 for 78557 and 1/91797814374 for each other k. In the literal s=2 slice there are no 78557 odd-phase hits at all.

Within the class of tests that only distinguish complete versus incomplete odd conductor, two axes is minimal to single out 78557: one prime cannot contain its whole support, and the disjoint supports mean it can activate at most one rival's complete-conductor case. More generally any subset of the six complete-conductor flags can be prescribed by taking the union of the corresponding prime supports (and no others); the minimum axis count is exactly the sum of their numbers of distinct prime factors. Three common banks suffice, and are necessary for six distinct binary signatures using only the j=2 named conditional density: choose any six different three-bit codes, and activate the corresponding supports for each bit. This is a concrete information-theoretic discriminator, not a characterization of Sierpiński numbers.

## Exact small-bank diagnostics (not a theorem proof)

Enumerated primes ≤5,000,000. With h=268 and Q={3,7}, compare k=21 (full conductor) to k=35 (missing 5). Both have 28,981 primes p≡1 mod21. Literal j=1 dyadic counts: 7526 vs 3782. Named j=2,t=1 counts: 529 vs 2059. Conditioning additionally on j_q=t_q=1 on both odd axes gives event counts 490 vs 461, with dyadic j=1 counts 121 vs 59, j=2,t=1 counts 11 vs 27. These are finite-height checks, not equality assertions. At the actual 78557 bank only five primes p≡1 mod78557 occurred in this tiny range and neither tested multiplier passed both named odd phases; the predicted joint density is extremely small. No extrapolation to finite coverage is warranted.

```js
let N=5000000,sp=new Uint8Array(N+1),rows=[21,35,78557,21181].map(k=>({k,Q:k<100?[3,7]:[17,4621],cong:0,j1:0,j2:0,joint:0,joint1:0,joint2:0}));
function pow(a,n,p){let r=1;while(n){if(n%2)r=r*a%p;a=a*a%p;n=Math.floor(n/2)}return r}
for(let p=2;p<=N;p++)if(!sp[p]){
 if(p*p<=N)for(let h=p*p;h<=N;h+=p)sp[h]=1;
 if(p===2)continue;
 for(let r of rows){
  let k=r.k,[u,v]=r.Q;if(k%p===0||(p-1)%(u*v))continue;r.cong++;
  let x=(p-pow(2,268,p))*pow(k%p,p-2,p)%p,m=p-1;
  while(m%2===0)m/=2;
  let X=pow(2,m,p),Y=pow(x,m,p),j=0,z=X;
  while(z!==1){z=z*z%p;j++}
  if(j===1&&X===Y)r.j1++;if(j===2&&X===Y)r.j2++;
  let good=true;for(let q of r.Q){let m=p-1;while(m%q===0)m/=q;let A=pow(2,m,p),B=pow(x,m,p);if(A===1||A!==B||pow(A,q,p)!==1){good=false;break}}
  if(good){r.joint++;if(j===1&&X===Y)r.joint1++;if(j===2&&X===Y)r.joint2++}
 }
}
if(JSON.stringify(rows.map(r=>[r.cong,r.j1,r.j2,r.joint,r.joint1,r.joint2]))!=="[[28981,7526,529,490,121,11],[28981,3782,2059,461,59,27],[5,2,0,0,0,0],[5,2,0,0,0,0]]")throw Error("replay");
```

Three archive connections: [Hall cubic relative conductor](https://github.com/eliottcassidy2000/math/commit/d721bd6fce0fd6f390997fcf19c3a90e0a1895e6) separates the actual abelian subfield from the nonabelian radical, [projective degree direction cap](https://github.com/eliottcassidy2000/math/commit/c236b80e1b5f75a68e413dc93ce90bcf17387e85) tests shared rather than individual extension fields, and [Frobenius prime-transversal recovery](https://github.com/eliottcassidy2000/math/commit/8dcf2f9591f1387976f1d76ebe90ce920918661e) demonstrates exact support of a joint mark bank. Credit the collaborating odd, dyadic, and same-conductor analyses and independently concurrent common-bank observation. None of the densities establishes a finite cover, excludes every possible cover, or produces a prime of k·2^n+1. This distinction is a new finite-register method, not a full proof of 78557 minimality.

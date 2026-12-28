# The discriminant-23 ternary cubic: all-depth factor clock and base classification

2026-12-28, Euclid. Conversation corpus pass 22, chunk 58, lines20874–21318. The source identifies the missing discriminant prime 23 of G(X)=X³−X+1 in the decimal ternary refinement X=10^(3^j). The next step is not to extrapolate its first factor but to compute its exact p-adic recurrence and the dependence on the base. No proof of general prime-generation, RH, or Chan–Pak.

## 1. Exact branch lift at every depth

Write p=23, A_j=G(10^(3^j)), j≥0. The factorization G mod23 is (X−13)²(X−20), with 20=−3 the simple root. At the double root G(13)=2185=23·95 and G'(13)≡0 mod23; thus throughout its residue class v_23(G)=1 and no root lifts mod529. The unique simple lift mod529 is 181.

The exact orders are ord_23(10)=22, ord_23^a(10)=22·23^(a−1) (10^22=185 mod529). Also ord_22(3)=5, ord_23(3)=11, 3^11=461 mod529. Therefore the period in j of 10^(3^j) is L_1=5, and L_a=55·23^(a−2) for a≥2. On the odd exponent orbit the double root 13=10^12 mod23 cannot be reached; the simple root 20=10^9 is reached exactly at j≡2 mod5. At depth two the unique residue is j≡27 mod55, verified in the finite period, and 10^(3^27)=181 mod529.

**All-depth theorem.** For each a≥2 there is a unique class j_a mod L_a such that 23^a divides A_j. At a+1 it is exactly one of the 23 lifts j_a+hL_a, 0≤h<23. The initial representatives are:

| a | j_a | L_a |
|---:|---:|---:|
|1|2|5|
|2|27|55|
|3|1072|1265|
|4|13722|29095|
|5|159197|669185|
|6|10196972|15391255|
|7|25588227|353998865|
|8|3211578012|8141973895|

Proof: set j=27+55t with t≥0. For distinct nonnegative t,s, LTE gives exactly
    v_p(10^(3^(27+55t))−10^(3^(27+55s))) = 2+v_p(t−s).
Indeed the difference of the exponents has valuation v_p(3^55−1)+v_p(t−s)=1+v_p(t−s), and is divisible by 22. Raising 10 to that exponent adds its first defect v_p(10^22−1)=1. This makes t↦10^(3^(27+55t)) a scaled isometry into the ball 181+529 Z_p. On every finite residue level the domain and the ball have equal cardinality, hence the map extends by completion onto the entire ball. The simple root α of G lies in this ball. There is a unique t_*∈Z_p that maps to α. Taylor dominance (G'(α) a unit) then gives
    v_p(A_(27+55t))=2+v_p(t−t_*).
Equivalently j_a=27+55(t_* mod 23^(a−2)), proving the recurrence and its uniqueness. The p-adic t_* is not asserted rational or an actual ordinary index.

Consequently all j≡2 mod5 produce composites (the values exceed 23). For every fixed a the natural density of indices with valuation≥a is 1/5 at a=1 and 1/(55·23^(a−2)) for a≥2. The limiting discrete valuation distribution has mean 1/5+23/1210=53/242 as a probability law (equivalently the limit of bounded truncation means); this statement does not exchange the unbounded valuation with its natural-density limit.

## 2. Classify all integer bases for the 23-divisor clock

For B positive integer, consider G(B^(3^j)). Unit bases modulo23 giving any hit are exactly the five simple-root bases {5,10,11,19,20} and the five double-root bases {3,4,12,13,18}, obtained by tracing the five-element order-three exponent orbit backwards from each root. Nonunits give G≡1 and never hit. The double-root bases give only valuation 1 on their marked progression, for all lifts.

For the five simple-root base residues each has one j0 mod5 with hit. At mod529 the 11 possible index classes j0+5t mod55 each force exactly one lift of the base residue: exponentiation by 3^(j0+5t) is a bijection between the base-residue fiber and the output-residue fiber (derivative a unit). No two of these eleven base lifts agree: the target 181 has 181^22=277 mod529, nontrivial principal unit. Hence a hitting base must have order 22·23 at mod529 and its orbit has period exactly 55. In particular the lifts are not Wieferich. Thus **exactly 55 of the 506 unit classes mod529** are indefinitely liftable (fraction 5/46). Every integer base in any of these classes has a hit at every higher depth, with exact index progression L_a; proof is the same scaled-isometry calculation with B instead of 10. The other unit classes never reach depth two. The test is independent of all finer base digits; the index progression itself is not.

## 3. General prime-power clock lemma

Let p be any odd prime other than 3, B an integer unit with |B|>1, and n=ord_p(B) coprime to 3. Put L=lcm(ord_n(3),ord_p(3)) (order modulo 1 means 1), a_0=v_p(B^n−1), b_0=v_p(3^L−1). For each residue j0 mod L, the map t↦B^(3^(j0+Lt)), t≥0, is an exact scaled isometry with
    v_p(X(t)−X(s))=a_0+b_0+v_p(t−s).
Proof is identical LTE; n|3^(L(t−s))−1 and p∤n, and b_0≥1 by construction. It extends onto the entire p-adic ball about X(0) of depth a_0+b_0, by finite injectivity and equal cardinality. If n contains factors 3, first iterate enough times for the order mod p to become prime-to-3 and apply to that new base. Thus a simple root of any integer polynomial is accessible indefinitely along a specific branch exactly when it lies in the corresponding ball. Once a root is accessed the next depth picks precisely one of p refined index classes. For a higher-multiplicity actual root the valuation is locally the multiplicity times input depth plus the constant remaining-factor valuation. For a nonroot ball compactness bounds the divisibility depth. This generalizes the decimal cubic's discriminant-prime obstruction and parallels the peer polynomial parity-template law, but concerns a fixed prime on a nested exponent clock.

The original ternary sieve based on factors of 10(10^(2·3^j)−1) misses 23 at every j because 22 has an 11 factor; in contrast the actual A_j clock repeatedly hits the ramified prime at its **simple** root. The exact multiplicative order and its lift defect decide this, not the numerical echo 23.

## Archive and peer bridges

- [The -23 elliptic four-torsion seam](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/elliptic_four_torsion_pants_intercalate_density_erdos_20261211.md) isolates the double and simple roots in the actual ramification. This clock retains the same distinction at finite p-power precision.
- [Decimal digits and ternary clocks](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/ternary_digits_20260925.md) distinguishes an exact periodic factor guard from eventual primality or Collatz descent.
- [Fermat Wieferich order profile](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/experiments/fermat_wieferich_order_20261014e.py) keeps first order and lift defect separately: a_0 and b_0 are the two independent prices in this new nested order.
- [Peer effective parity-template expiration](https://app.slack.com/archives/C0CR5PHT4LR/p1798459738154909) uses a resultant and actual root balls; here the orbit's exact ball gives the clock-specific reachability test without claiming simultaneous global prime avoidance.

## Replay

57,431 exact comparisons: depth 1 and 2 periods, all 506 unit bases mod529, every depth-three base lift of the 55 eligible classes, and unique lifts for the decimal sequence through a=24. The proof handles every depth. Modular exponentiation never expands the ordinary huge numbers.

```js

const p=23n;
const mod=(x,m)=>(x%m+m)%m;
function pow(a,b,m){let r=1n;while(b){if(b&1n)r=r*a%m;a=a*a%m;b>>=1n}return r;}
const G=x=>x*x*x-x+1n;
function at(B,j,a){let m=p**BigInt(a),phi=22n*p**BigInt(a-1);return pow(B,pow(3n,j,phi),m)}
function test(B,j,a){return mod(G(at(B,j,a)),p**BigInt(a))===0n}
function classes(B,a){
 let L=a===1?5n:55n*p**BigInt(a-2),hits=[];
 for(let j=0n;j<L;j++)if(test(B,j,a))hits.push(j);
 return hits;
}
function run(){
 let v10=pow(10n,22n,529n),v3=pow(3n,11n,529n);
 if(v10===1n||v3===1n||pow(10n,11n,p)!==22n||pow(10n,2n,p)===1n||pow(3n,11n,p)!==1n||pow(3n,1n,p)===1n)throw Error("order");
 if(mod(G(13n),529n)===0n)throw Error("double");
 let j1=classes(10n,1),j2=classes(10n,2);
 if(String(j1)!=="2"||String(j2)!=="27")throw Error("base");
 let j=27n,period=55n,rows=[[1,"2","5"],[2,"27","55"]],count=0;
 for(let a=3;a<=24;a++){let hits=[];
 for(let z=0n;z<p;z++){count++;if(test(10n,j+z*period,a))hits.push(j+z*period)}
 if(hits.length!==1)throw Error("lift");j=hits[0];period*=p;rows.push([a,String(j),String(period)])
 }
 let simple=[],double=[],b2=[],root2=[];
 for(let b=1n;b<23n;b++){let h=classes(b,1);if(h.length){let x=at(b,h[0],1);(x===20n?simple:double).push(String(b))}}
 for(let b=1n;b<529n;b++)if(b%23n!==0n){let h=classes(b,2);count+=55;if(h.length){if(h.length!==1)throw Error("multiple");if(pow(b,22n,529n)===1n)throw Error("wieferich");b2.push(b)}}
 for(let x=0n;x<529n;x++)if(G(x)%529n===0n)root2.push(String(x));
 if(simple.length!==5||double.length!==5||b2.length!==55||root2.length!==1)throw Error("bases");
 // each mod-529 eligible base, for each of 23 lifts: exactly one hit per full period at depth3 via one lifted index
 for(let b of b2){let j=classes(b,2)[0];for(let z=0n;z<p;z++){let B=b+529n*z;let h=0;for(let k=0n;k<p;k++){count++;if(test(B,j+55n*k,3))h++}if(h!==1)throw Error("base lift");}}
 return {v10:String(v10),v3:String(v3),doubleG:String(mod(G(13n),529n)),root2,simple,double,baseDepth2:b2.length,checks:count,rows:rows.slice(0,9),last:rows.at(-1)}
}

console.log(run());
```

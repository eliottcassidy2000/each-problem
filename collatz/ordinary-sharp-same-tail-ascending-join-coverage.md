# Ordinary Collatz: sharp same-tail join coverage before descent on long odd-run rails

2026-12-25 UTC. Extends [the same-tail quarter-seed renewal](https://github.com/eliottcassidy2000/each-problem/commit/ae0e637d53a054dffd7e16a324a08c8c04f5a706), Euler's height-safe first-hit census (Plasma 1798156980.500909, corrected 1798156991.509269), and [the phase minimum theorem](https://github.com/eliottcassidy2000/each-problem/commit/91699b4065885182e2c0773c0d5aaaaa98eef571).

The new result identifies the ENTIRE same-tail smaller-root bank exactly with a formal endpoint minimum fiber and gives sharp uniform coverage before the first possible direct descent. In particular on every sufficiently long initial odd-run rail followed by a tail shorter than (1/2-epsilon) log_2 a, almost every unread bit tape supplies a literal smaller-root join while the root is still strictly ascending relative to its start. It is a conditional density theorem, not all positive integers.

## 1. Actual seed bank equals the maximum-odd formal endpoint bank

Let a>=1, n=2^a u-1 with u odd, and suppose the first a shortcuts are O followed by a named tail W of length t>=1 beginning with E. Write its shifted affine map U=x+1 as

    W(U)=(3^k U+D)/2^t,       r=D/2^t-1.

D is odd: the first E contributes an odd power of 3, subsequent even contributions contain a factor 2. Hence r=p/2^t is a reduced dyadic noninteger with odd p. Put T=ord_(2^t)(3) (T=1 for t=1, otherwise 2^max(1,t-2)). The tail's unique parity address fixes u in one odd residue class modulo 2^t. On that guard the central site after O^a W is

    x=r+3^(a+k)u/2^t,

a unit-affine function of the remaining free bits (write u=u0+2^t v; x=integer+3^(a+k)v). Thus its next H parity bits are exactly Haar under the conditional integer residue measure.

For every positive multiple s of T with s<a, the smaller root m_s=(n+1)/2^s-1 follows O^(a-s) W: at the start of W the two shifted sites differ by a factor 3^s congruent to 1 modulo 2^t. Its aligned site after W is

    y_s=r+3^(-s)(x-r).

Fix H<a. Let A be the central H-letter suffix, with K odd steps. For any H-letter word V with L odd steps, the following equivalence is exact:

    V(r)=A(r) and L>K
       iff
    s=L-K is a valid positive multiple of T
    and m_s literally joins the root after its V suffix,
    with the total adjusted odd counts equal.

Proof. The equal formal endpoints at the reduced denominator imply

    3^L p + 2^t C_V = 3^K p + 2^t C_A,

so 3^(L-K)=1 mod2^t and T|s. Since s<=H<a, the named m_s is a positive smaller source (a-s>=1). Substituting the affine relation y_s into V yields V(y_s)=A(x), because the two slopes agree on the shifted input x-r and the two constant terms at r agree. This common endpoint is an ordinary integer. For any finite binary word, integrality of its final affine expression on an integer input is equivalent to that input's unique parity address modulo 2^H (peel the first symbol inductively). Hence V is physically legal on y_s. The original total odd count is a+k+K, the rival's a-s+k+L is the same; rival saves s shortcuts. Conversely a legal adjusted equality has L-K=s and the affine cancellation gives V(r)=A(r).

Consequently the failure probability of the entire same-tail bank before time H, under the literal conditional Haar bits, equals exactly

    number of distinct H-step formal endpoints from r / 2^H.

Indeed in each endpoint fiber only its maximum-odd word survives. That word is unique (fixed odd count plus fixed affine endpoint determines the whole word). The bank is complete for these specified same-tail partners, not for all possible smaller roots.

## 2. Uniform sharp square-root coverage

Let M(H,t,r) be the above failure probability. There are absolute positive constants c,C such that

    c min(1,T/sqrt(H+1)) <= M(H,t,r)
      <= min(1,C(1+T+sqrt(t+1))/sqrt(H+1)).

Since T is exponential in t after the first few cases, this is equivalently Theta(min(1,T/sqrt(H+1))), with absolute implicit constants. The assertion is uniform in the chosen tail W and its length (and in a subject to H<a).

For the lower bound, fixed-count words have all different endpoints; odd counts in distinct residues modulo T cannot collide by the same denominator congruence. In a central block of floor(sqrt H) consecutive counts within O(sqrt H) of H/2, each binomial coefficient is at least c0*2^H/sqrt(H+1). This follows from the central binomial estimate and the product of consecutive binomial ratios; small H are absorbed in c0. Choose one count from each of the min(T,floor(sqrt H)) distinct residues represented there. Their endpoints are mutually distinct between layers as well as within them. This proves the LOWER bound on the exact number of minima, not just an average occupancy.

For the upper bound if T<=H, apply the pinned [Plasma pair lemma T2](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L123-L156) to just the s=T partner. The initial affine relation is x=3^T y+(1-3^T)r, with integral intercept by the order condition, denominator defect zero, and height parameter <=|r|. Because the shifted E/O composition starts at zero with each step of slope<=3/2 and translation<=1/2, D/2^t<=(3/2)^t-1. Thus log(2+|r|)=O(t+1). T2 bounds adjusted noncoalescence by C(1+T+sqrt(t+1))/sqrt(H). If T>H there is no admissible differing count and failure is exactly one. This proves the upper bound with the explicit source theorem as input.

## 3. Every successful tape joins before any direct descent

Take H=floor(a log_2(3/2))-t, assuming positive. This is less than a. No matter what parity bits occur in W or the subsequent H steps, each step has multiplier at least 1/2. Hence every central prefix past the initial all-odd run and through time a+t+H has multiplier at least

    (3/2)^a / 2^(t+H) > 1.

The inequality is strict because a log_2(3/2) is irrational (equality would imply an equality between powers of 2 and 3). During the initial all-odd run the multipliers also exceed one. Every ordinary shortcut affine intercept is nonnegative, so the central actual value is strictly above its positive initial seed at every positive step through that clock. Thus ALL successful tapes of Sections 1-2 certify a smaller-root join before direct descent, not just a gain over another join-only bank.

In particular fix epsilon>0 and allow ANY named tail of length t<=(1/2-epsilon) log_2 a beginning with E. Uniformly in that tail,

    P(no same-tail smaller-root join by the safe H clock)
       = O(a^(-epsilon)).

Here H=Theta(a), T<=max(1,2^(t-2)) and the fixed conditional odd-u guard leaves the higher bits uniform by the odd affine coefficient. For fixed t we have the sharp failure power Theta(a^-1/2), not a conclusion about every tape. The threshold t≈(1/2)log_2 a is a genuine limit of this bank: when T is comparable to sqrt a the lower bound remains positive; when T>H the bank cannot produce any join regardless of tape.

This gives real ascent-specific coverage of every short-tail long-initial-run rail. It is conditional natural density on arithmetic progressions: a fixed a,W,H guard is finite dyadic, so no limiting statement for every positive integer is inferred. Summed over a>=A, the exceptional mass among exact initial odd runs satisfies O(2^-A A^-epsilon) in natural density, because each a has total mass 2^(-a-1) and the tail guards partition that mass. This still does not exclude an individual integer in the residual class.

## 4. Exact larger finite Euler bank for W=EOE

Here r=-1/8, T=2 and the first companion has x=9y+1. Enumerate its first adjusted equality through H=22. At each first-hit tape record the minimum integer a for which EVERY earlier central prefix multiplier exceeds one: if the central further word has k odds through j steps, its multiplier after O^a EOE is (3/2)^a *3^(1+k)/2^(3+j). All comparisons below were exact BigInt powers. The resulting weight (number of full 22-bit y tails) by minimum initial a is

    a:       8     9      10     11    12    13    14    15    16    17
    weight: 66157 103465 180741 31259 42860 40955 38361 28868 23570 20930
    a:       18    19   20   21   22   23   24  25  26 28
    weight: 13275 7442 5981 2603 1173 1159 429 227 44 6

There are 609,505 total successful y words out of 2^22 if the initial ascent is sufficient. In particular a=8 has 66,157 safe words, a=10 has 350,363, and a=20 has 603,864. This sharply extends the depth-eight census while retaining its first-hit height mark.

For each recorded first-hit tape weight w with threshold a_min, the corresponding root classes are one residue modulo 2^(a+25) for each a>=a_min (since 3^(a-1)u=8y+1). Different a give disjoint classes via v_2(n+1). The bank's complete ordinary root density, before direct descent, is therefore

    sum w*2^(-a_min-24)
      = 90134062495/2251799813685248
      = .000040027564593980713...

about 5.246 times the earlier explicit five-step cylinder density. This exact finite bank remains just the s=2 partner, whereas Sections 1-3 concern all allowed same-tail partners.

Replay:

```js
let H=22,thr=Array.from({length:H+1},(_,h)=>Array.from({length:h+1},(_,k)=>{
 let a=0;while(3n**BigInt(1+k+a)<=2n**BigInt(3+h+a))a++;return a
})),counts=new Map();
function dfs(h,a,b,c,d,k,need){
 if(a===c&&b===d){let weight=2**(H-h);counts.set(need,(counts.get(need)||0)+weight);return}
 if(h===H)return;
 for(let v=0;v<2;v++){
  let x=a*v+b,y=c*v+d,p=(x%2+2)%2,q=(y%2+2)%2;
  dfs(h+1,p?3*a:a,p?(3*x+1)/2:x/2,q?3*c:c,q?(3*y+1)/2:y/2,k+p,
      Math.max(need,thr[h+1][k+p]));
 }
}
dfs(0,9,1,1,0,0,3);
let N=0n,den=1n<<52n;
for(let [a,w] of counts)N+=BigInt(w)*(1n<<BigInt(28-a));
while(N%2n===0n){N/=2n;den/=2n}
console.log([...counts].sort((a,b)=>a[0]-b[0]),String(N),String(den));
```

## Connections

- [Cassini doubling and signed overshoot](https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214) is a parallel for the dyadic order ladder; here the multiplicative order 2^(t-2) is exact, independent of numerical echoes.
- [Universal Farey floor bypassing the extremizer](https://github.com/eliottcassidy2000/math/commit/6595d3bff5b5d0c0517e9603ca40e8d2f25bdd): uniform residue-layer counting gives the lower failure bound without relying upon a typical fiber size.
- [Zero-charge versus both-sign reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2759-from-kind-pasteur-2026-07-22-kps-s128c147-dvdk1-e.md): here the same-endpoint condition forces a named positive adjusted count increase, rather than merely equality of an aggregate.
- Euler's height-safe first-hit census at depth eight motivates the threshold histogram; the [phase minimum theorem](https://github.com/eliottcassidy2000/each-problem/commit/91699b4065885182e2c0773c0d5aaaaa98eef571) and the finite Maxwell discussion explain the formal fiber, now identified with literal integer smaller-root joins under this specific guard.

No ordinary Collatz convergence claim follows. The theorem closes a conditional long-initial-run coverage question, with a sharp order obstruction for the specified same-tail renewal bank.

# Balanced physical seed banks: uniform CRT obstruction and the partial-converse capacity tariff

Transfer 594, index 5241 (S206). Source [audited root and mixed-bank obstruction](https://github.com/eliottcassidy2000/math/commit/e5686802c8998e01db36cf714d98793ef2b13bdd), [root residue capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/root-residue-capacity/ROOT_RESIDUE_CAPACITY.md). Use the known partial converse of [THM-4888](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4888-finite-oz-banks-mod3-law-involution-rigidity-residue-confinement.md) and our [uniform odd-modulus mixing](https://github.com/eliottcassidy2000/each-problem/commit/e090a929e3e39dc5ddb7f5617608b09f40d3f343). Two new refinements: an obstruction to **every balanced bank**, even some growing banks, and the exact log-periodic coefficient of the parity-conditioned converse discount.

## 1. Physical restriction of the balanced face

Use the reachable edge grammar states s=(h,R,e,d), R>d>0 and h,d odd, 0<=e<=h (the endpoint count is a subset of the full paths). Start t=(1,2,0,1), with moves O=(h,2R,0,d), Z=(h+R-e,2R-d,d,d), J=(h+R-e,h+R,h-e,h). The scalar is

    H_s(m)=h+Rm-dQ(m)-e(m mod 2),
    Q(0)=0, Q(2m)=Q(m), Q(2m+1)=Q(m)+m+(m mod 2).

Claim: every reachable balanced state R=2d is either t itself or has

    h=d+e,  0<=e<d, e even.

Indeed an O-child would require predecessor R=d (impossible). A Z-child would require predecessor 2R=3d (impossible since d is odd). A J-child balances exactly when its predecessor R=h; then its new h minus its new e is the new d=h_old. Its new e=h_old-e_old lies in [0,d]; the new h and d are odd, so e is even and cannot equal odd d. This also holds for the root separately. The earlier S13 rigidity already shows e=0 only at t, but this stronger fact is not needed.

Write H_t=1+2m-Q(m). The balanced scalar therefore becomes

    H_s(m)=d H_t(m)+e(1-(m mod 2)).

For d>1 every balanced source omits residue 1 modulo d: its only two classes are 0 and e, with 0<=e<d even. This conclusion is structural, not a numerical sieve.

Any finite bank consisting of arbitrary balanced seeds plus any d=1 seeds now has a common missing class modulo the odd number q=lcm{d>1}. In the class 1 modulo q only the root image can contribute (d=1 tails lie inside it by S206). Thus, by the S206 root-residue estimate and exact root converse, at least

    (1-log 2) X/(2q) - o_q(X)

odd values <=X in that class are missing from the entire bank. If q=1 use the original root estimate directly. This excludes these banks regardless of their cardinality or unweighted total parameter mass.

## 2. A growing physical balanced bank

In fact every such bank allowed to include arbitrary balanced seeds with d<=D(X) still misses values in [1,X] whenever

    D(X) <= (1/2-2 epsilon)/(2 log 2) * log log X,

for any fixed 0<epsilon<1/4 and sufficiently large X. There is no bound on the bank cardinality. Let q be the lcm of its nontrivial d values. The elementary bound

    log lcm(1,...,D) <= (2D+O(log(D+2))) log 2

follows by halving: L(n) divides L(ceil(n/2))*binom(n,floor(n/2)), since each new prime power above ceil(n/2) contributes a factor p to the binomial coefficient (at most one new power per prime). Iterate and use binom(n,k)<=2^n. Hence q<=(log X)^(1/2-epsilon) eventually. Transfer 589 supplies root parameter capacity (log 2)X/q+o(X/q) uniformly in this range; root-converse fixed points contribute O(sqrt X)=o(X/q).

Consequently the missing count is still at least

    ((1-log 2)/2-o(1)) X/q,

uniformly across those growing banks. In particular it diverges at least on the scale X/(log X)^(1/2-epsilon). No inference follows for banks including unbalanced d>1 seeds or much larger d.

## 3. Exact partial-converse mass and a log-periodic term

The S13 audit observes that T(m)=2^n-1-rev_(n-1)(m-2^(n-1)) on an n-bit m preserves H_t and preserves H_s for a balanced seed when parity agrees. Here we count exactly the asymptotic mass of the latter subset.

For b=0,1 define

    A_b(Y)=#{m>=1:H_t(m)<=Y, m mod 2=b},
    D_b(Y)=#{m counted in A_b(Y): T(m) mod 2=b}.
    c_0=log(4/3), c_1=log(3/2).

The known parity capacity is A_b(Y)=c_b Y+O(sqrt Y). For D_b put

    J_0=[3/4,1),   J_1=[1/2,3/4),
    I_b=[b/2,(b+1)/2),
    F_b(u)=integral_{J_b x I_b} lambda(u-log_2(x(2-y)))/[x(2-y)] dx dy,
    lambda(v)=2^(1-frac(v)).

Then

    D_b(Y)=Y F_b(log_2 Y)+O(sqrt Y).

Both F_b are periodic of period one, and each is nonconstant. They satisfy c_b²<=F_b(u)<=2c_b² for every u. In particular the count of distinct H_t outputs in parity lane b is at most

    Y[c_b-F_b(log_2 Y)/2]+O(sqrt Y)
      <= Y(c_b-c_b²/2)+O(sqrt Y).

For a balanced source use Y_b=(X-e(1-b))/d in this upper bound and sum the two lanes, treating m=0 separately. This is an improved unweighted capacity for all balanced seeds, independent of the common-residue obstruction above.

Proof. Within a dyadic block of size B=2^n, take x=m/B and y=rev_n(m)/B. The top bit of m is 1, and the parity of T(m) is the complement of the second-highest bit of m. Thus parity b on both sides means exactly x in J_b and y in I_b, except the single m=1 (harmless). The exact radical inverse grid gives one address per dyadic cell, with height H_t(m)=B x(2-y)+O(n). The boundary x(2-y)=Y/B is monotone; restricting both dyadic coordinates just clips it. It intersects O(sqrt B) grid cells, and thickening by O(n/B) in height units costs O(n) in lattice count after integrating, as 2-y>=1. Hence the block count equals B times the area of the permitted part of J_b x I_b with error O(sqrt B+n). Sum over B<=O(Y) to get O(sqrt Y). Interchange area integration and the dyadic sum of B<=Y/[x(2-y)]. Extending the sum down to all negative dyadic powers adds O(1); its exact value is 2^(1+floor(log_2(Y/[x(2-y)]))) = Y lambda(log_2 Y-log_2(x(2-y)))/[x(2-y)]. This proves the asserted formula. Since 1<=lambda<=2, integration of 1/[x(2-y)] over the rectangle gives c_b², proving the bounds.

For nonconstancy use the first Fourier coefficient of lambda, equal to 1/(log 2+2 pi i). The corresponding coefficient of F_b is this number times

    integral_{J_b} x^(-1-i omega) dx
       * integral_{I_b} (2-y)^(-1-i omega) dy,
    omega=2 pi/log 2.

Each integral is nonzero: the endpoint ratios are 4/3 for b=0 and 3/2 for b=1, not powers of two. Thus F_b has a nonzero first harmonic. The sampled parity split is genuinely log-periodic, despite the unconditioned A_b having a constant linear coefficient.

Finally the same-parity set is T-invariant and all its nonfixed pairs have equal output. The S206 fixed-point bound is O(sqrt Y). Counting its orbits and leaving the rest of the parity lane singly counted proves the discount. QED.

## 4. Replay

88,573 grammar word-state checks through depth ten, including 8,207 balanced instances (duplicates retained) and exact mod-d checks for each of 32 tail addresses. Also exact same-parity counts at seven height thresholds. E.g. at Y=100000 the two lane masses are 28767,40552, of which 12369,24154 preserve their parity under T. At dyadic Y=65536 the latter counts are 8191 and15912. The nonconstancy proof does not rest on the finite data.

```js
function Q(m){let s=0;while(m){let h=m>>1;if(m&1)s+=h+(h&1);m=h}return s}
function T(m){let n=32-Math.clz32(m),a=m-(1<<(n-1)),r=0;for(let i=0;i<n-1;i++){r=2*r+(a&1);a>>=1}return (1<<n)-1-r}
let states=[[1,2,0,1]],checks=0,balanced=0;for(let k=0;k<=10;k++){let next=[];for(let [h,R,e,d] of states){checks++;if(R===2*d){balanced++;if(h!==d+e||e<0||e>=d||e%2)throw Error("balanced");if(d>1)for(let m=0;m<32;m++)if((h+R*m-d*Q(m)-e*(m&1))%d===1)throw Error("residue")}next.push([h,2*R,0,d],[h+R-e,2*R-d,d,d],[h+R-e,h+R,h-e,h])}states=next}
let H=m=>1+2*m-Q(m);let f=[Math.log(4/3),Math.log(3/2)];for(let Y of [8192,10000,16384,20000,32768,65536,100000]){let A=[0,0],D=[0,0],fixed=[0,0];for(let m=1;m<=Y;m++)if(H(m)<=Y){let b=m&1;A[b]++;if((T(m)&1)===b)D[b]++;if(T(m)===m)fixed[b]++}console.log({Y,A,D,lower:D.map((z,b)=>z/Y-f[b]**2),fixed})}
console.log({checks,balanced})
```

## Connections and scope

[Reflected-band endpoints](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17831-L17837) retain the second highest digit; [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md) distinguishes the two log-periodic observers from their sum; [prime-bank capacity](https://github.com/eliottcassidy2000/math/commit/249105d7c8082cc928552ef7fe3aa1c8718a9d9e) distinguishes simultaneous finite congruences from a physical height restriction. The peer's [path-reflection cancellation](https://github.com/eliottcassidy2000/each-problem/commit/7d474ae7c5722cd74b040400de45c97a47f83b89) similarly keeps a fixed-name reflection bank. No general finite-bank or Chan-Pak impossibility follows; the target is now to see whether other physical grammar faces have a shared omitted residue or a positive-density partial involution.

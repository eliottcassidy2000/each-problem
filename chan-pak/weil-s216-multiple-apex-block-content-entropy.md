# Ordered-block arithmetic content with multiple apexes; heterogeneous entropy fence

Transfer 586, index 5233, S202. Extend the archive's [fixed-block entropy theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/fixed-block-entropy/PROOF.md) and the earlier [sharp triangle-interface valuation](https://github.com/eliottcassidy2000/each-problem/commit/cb8cd763f464ecccf2fed27471c70ef126f59030). All blocks and apex arcs here are physical. Neither assertion proves or refutes the unrestricted Chan–Pak spectrum.

## 1. General prime-content tariff

Let T be formed from any ordered sequence of nonempty tournaments S_1→...→S_m, and r additional arbitrary apex vertices, with arbitrary apex incidences and internal apex tournament. No strongness of T or of its blocks is needed for the valuation result. Write P_q(S) for ordered q-bin path covers, allowing empty bins, and F_j(S) for ordered covers by j nonempty paths.

Define

    gamma_i(r)=gcd(P_1(S_i),...,P_(r+1)(S_i))
              =gcd(F_1(S_i),...,F_min(r+1,|S_i|)(S_i)).

The equality follows from P_q=sum_j binom(q,j)F_j and the unit lower-triangular binomial matrix; terms with j>|S| vanish. For each prime p let v_i=v_p(gamma_i(r)), and sort decreasingly v_(1)>=...>=v_(m).

**Theorem.** For every such T,

    v_p(H(T)) >= sum_i v_i − sum_(j=1,...,min(2r,m)) v_(j).       (1)

This is a uniform bound for all arbitrary incidences, including singleton spacers and arbitrarily heterogeneous block sizes. It is stronger than an entropy count for targets with a restricted prime budget.

**Proof.** Split a Hamilton word at its r named apex vertices. Fix their order, and record which of the r+1 non-apex path segments are empty. For each nonempty interior segment record its first and last block indices. For the first segment record only its last block (the end contacting the first apex); for the last record only its first block. For r=0 the single segment has no recorded boundary. There are at most 2r named boundary block indices in a skeleton.

Each segment visits block indices weakly increasingly, as the interblock arcs all point forward. For each block not named as a boundary, the skeleton determines the set of eligible segments in which it may occur, using strict inequalities at recorded boundaries. Let q_i be their number. Each eligible segment may receive a possibly empty piece from that block. All vertices of the block must be allocated exactly once, so the independent number of choices is P_(q_i)(S_i). If q_i=0 the skeleton has zero completions. For a boundary block, the local choices can be constrained by the apex contact and nonempty endpoints; their count is some nonnegative integer. Concatenating the local pieces in increasing block order recovers a unique Hamilton path with the prescribed apex order and skeleton; conversely each Hamilton path contributes to exactly one skeleton. The empty-segment apex adjacency condition can discard a skeleton but introduces no coupling of nonboundary choices. Thus each skeleton's count is a multiple of the product of gamma_i(r) over all but at most 2r blocks. For each p, the least possible valuation of those products is the right side of (1). The sum of skeleton counts has at least that valuation. QED.

In particular |Aut(S_i)| divides each P_q(S_i), because any automorphism fixing an ordered tuple of ordered paths fixes every vertex. The tariff can be sharpened beyond automorphism order by the actual binomial content.

For a directed triangle C3, P_q=q³+2q, divisible by 3 for every q; P_1=3. For regular cyclic five-board C5, c3=5,c5=2, and the inherited odd-cycle collection formula in q colored bins gives P_q=q⁵+10q³+4q. Modulo 3 or 5 this vanishes for every integer q (use q³≡q mod3 and q⁵≡q mod5); P_1=15. Thus for a sequence containing a C3 blocks and b regular C5 blocks, with any number of other blocks, the following explicit divisor is universal:

    3^max(0,a+b−2r) · 5^max(0,b−2r) | H(T).

This extends the older triangle-only valuation to heterogeneous prime content. In particular arbitrary singleton spacers cannot repair this valuation obstruction. An eventual prime-height construction retaining many such modules requires enough apexes to pay the named block budget. It does not say every graph admits such a block decomposition.

The triangle bound is already known sharp for general r in the earlier interface theorem. For a self-contained r=1 sharp check: take m>=2 triangle blocks, root beating exactly one vertex in each of the first two blocks and losing to all later vertices. Terms with two root-contact blocks separated by at least one block are divisible by 3^m, because each free interior cover is 12 and each boundary two-bin count with specified endpoint is 3 per eligible endpoint. Terms with both contacts in one block or only one contact are divisible by 3^(m−1). The only possible contributions mod 3^(m−1) are the adjacent contacts with all earlier blocks before and all later blocks after the root. At seam i,i+1 they contribute 3^(m−2)(3−k_i)k_(i+1) where k_i is the root's outneighbor count on block i. For k=(1,1,0,...,0) the sum is2, so v_3=m−2. These examples are strong.

## 2. Heterogeneous entropy fence, even with singleton spacers

For this separate statement use just one root (r=1) and a fixed finite menu of strong nontrivial blocks. For type S define h_S=H(S), beta_S=P_2(S)>2^|S|, and w_S=number of binary root-incidence orbits under Aut(S). Replacing raw incidence patterns by their orbits preserves all possible scalar counts, because nonroot cross edges between blocks are uniform and block automorphisms extend independently.

A sufficient sparseness condition for arbitrarily mixed block sequences is

    sum_S w_S / beta_S < 1.                                  (2)

Indeed by continuity choose 0<t<1 with sum_S w_S beta_S^(−t)<1. In a strong root-containing graph, the archive's two-bin construction gives H>=product of beta_S over all interior blocks (first and last have fixed legal endpoints). For each ordered sequence sum H^(−t) over graph presentations modulo independent block automorphisms. The first and last blocks contribute finite constants; the interior sequence weights sum as a geometric series with ratio sum_S w_S beta_S^(−t). The one-block and singleton-root cases are finite. Thus the sum of generator counts H^(−t), counting each distinct count H>1 once, converges. Weak outputs have exactly one root-containing consecutive interval of blocks, with all other strong blocks as whole SCCs, so outside blocks supply multiplicative factors from the finite h_S menu. Their Euler product at t converges. Finally arbitrary ordered joins of these graphs multiply their counts; the Euler product over distinct generator values >1 converges by the same argument. Hence even this ordered-join closure has O(X^t) distinct counts through X, and omits infinitely many odd primes (reciprocal sum converges).

Concrete mixed bank: C3 has w=4 (3-cycle rotation), beta=12; strong C4 has w<=16, beta=32; C5 has w=8 (cyclic 5 rotation, all nonidentity rotations fix the all-zero and all-one words), beta=120. Thus their total ratio is at most 1/3+1/2+1/15=9/10. Arbitrary mixing among these three types stays sparse. The stronger raw-incidence condition would fail.

Even permit at most one singleton spacer per gap (including outer gaps) when the nontrivial menu is just C3,C5. A singleton has w=2,beta=2, so optional spacers cost the factor 1+2^(1−t) per gap. The geometric ratio at t=1 is 2(1/3+1/15)=4/5<1, preserving convergence for some t<1. A root SCC interval inherits the no-adjacent-singleton guard; endpoints cost at most constants and the all-singleton interval has length at most one. Outside singleton blocks have H=1 and create no scalar diversity. All conclusions follow as above. This genuinely enlarges the archive's fixed strong-block bank while respecting its known warning about unrestricted runs of singleton spacers; it places no arbitrary cap on the total number of singleton decisions.

## 3. Exact replay

The raw ordered path cover polynomials are counted by subset convolution. Literal Hamilton subset DP tests the tariff on heterogeneous ordered blocks with 0,1,2 apexes, including singleton spacers, and the sharp r=1 examples. Integer counts in the declared sizes are below 15! and exactly represented.

```js
function H(a){let n=a.length;if(!n)return 1;const M=1<<n,D=new Float64Array(M*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<M;m++)for(let i=0;i<n;i++){let v=D[m*n+i];if(v){let s=a[i]&~m;while(s){let t=s&-s,j=31-Math.clz32(t);D[(m|t)*n+j]+=v;s-=t}}}let h=0;for(let i=0;i<n;i++)h+=D[(M-1)*n+i];return h}
const cyc=n=>Array.from({length:n},(_,i)=>Array.from({length:(n-1)/2},(_,j)=>1<<((i+j+1)%n)).reduce((a,b)=>a|b,0));
function sub(a,mask){let I=a.map((_,i)=>i).filter(i=>mask>>i&1);return I.map(i=>I.reduce((s,j,k)=>s+((a[i]>>j&1)<<k),0))}
function P(a,q){let n=a.length,M=1<<n,h=Array.from({length:M},(_,i)=>H(sub(a,i))),v=Array(M).fill(0);v[0]=1;for(let j=0;j<q;j++){let w=Array(M).fill(0);for(let m=0;m<M;m++)for(let s=m;;s=(s-1)&m){w[m]+=v[m^s]*h[s];if(!s)break}v=w}return v[M-1]}
const gcd=(a,b)=>b?gcd(b,a%b):a, val=(n,p)=>{let e=0;while(n%p===0){n/=p;e++}return e};
const bank={1:[0],3:cyc(3),5:cyc(5)};
let gam={};for(let s of [1,3,5]){let g=0;gam[s]=[];for(let q=1;q<=6;q++){g=gcd(g,P(bank[s],q));gam[s].push(g)}}console.log(gam);
function make(sizes,r,mask){let n=sizes.reduce((a,b)=>a+b,0),a=Array(n+r).fill(0),at=0;for(let s of sizes){for(let i=0;i<s;i++){a[at+i]|=bank[s][i]<<at;for(let j=at+s;j<n;j++)a[at+i]|=1<<j}at+=s}
 let bit=0;for(let i=0;i<n+r;i++)for(let j=Math.max(i+1,n);j<n+r;j++){if((mask>>BigInt(bit++))&1n)a[i]|=1<<j;else a[j]|=1<<i}return a}
let checks=0,x=1n;for(let sizes of [[3,3,3],[3,1,3,1,3],[3,3,3,3],[5,3,1,3],[5,5],[5,5,3]])for(let r=0;r<=2;r++){let n=sizes.reduce((a,b)=>a+b,0)+r;if(n>15)continue;let m=r*(n-r)+r*(r-1)/2,limit=1n<<BigInt(m);for(let s=0;s<Math.min(12,Number(limit));s++){x=(1664525n*x+1013904223n)&((1n<<64n)-1n);let h=H(make(sizes,r,x%limit));for(let p of [3,5]){let vv=sizes.map(z=>val(gam[z][r],p)).sort((a,b)=>b-a),e=vv.slice(2*r).reduce((a,b)=>a+b,0);if(h%p**e)throw Error("content");checks++}}}
for(let m=2;m<=4;m++){let sizes=Array(m).fill(3),n=3*m;let h=H(make(sizes,1,((1n<<BigInt(n))-1n)^9n));if(val(h,3)!==m-2)throw Error("sharp");console.log(m,h,val(h,3))}
console.log(checks);
```

300 valuation checks passed; gammata for q<=6 are 1,3,15 constantly for singleton, C3 and C5. Sharp witnesses m=2,3,4 give H=41,537,6471 respectively, with v_3=0,1,2.

Three archive lenses: [the product-floor divisor-board pattern](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz_mod6_20260917_divisor_balance_family.md) separates valuation from scalar mass; [physical onset of disjoint packs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) keeps the named exceptional bins; [component symmetry product](https://github.com/eliottcassidy2000/math/commit/83af8c6454f6d94e3b46cdf38571bf09b78c7463) suggests quotienting independent incidence symmetries before estimating entropy. The peer's [private-cut odd-packing criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798550839084959?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) similarly marks actual exceptional seams. Our arithmetic proof uses a different Hamilton-word skeleton and applies to arbitrary apex arcs, not only private-cut switches.

# Exact all-defect polynomials for symmetric-Hamilton weighted Burnside (Cauchy transfer 1570)

Source [Opus May30 S6 RootPackets](https://github.com/eliottcassidy2000/math/commit/fb207a8f9e65b2604ac491d9a100f17c6ec8fb30), whose actual Lean module makes an open root walk telescope to a named endpoint boundary and a closed packet to zero, while the full Verify run timed out. Here the retained packets are consecutive moved-site contacts in a signed half-path. The endpoint cut and shared orbit-bit ledger are kept explicitly. This answers [Weil's weighted-inventory question](https://github.com/eliottcassidy2000/each-problem/commit/f4654031cae5b8e221191b389510086d6674d693), extending the [whole unweighted even-defect expansion](https://github.com/eliottcassidy2000/each-problem/commit/0fd72c6350156f32a78a83ca69dbd82495953559) and the [half-path compiler](https://github.com/eliottcassidy2000/each-problem/commit/27ff924a29333cb1df8fb4ca225a066f90be3721).

## 1. Named contact formula for an arbitrary fixed cycle type

Let σ be the paired-site permutation, all cycles odd, with moved support t≥3 and nontrivial cycle type μ. Paired charts fixed by σ have one independent fair signed A-bit and one independent fair G-bit for each unordered site-pair orbit, and independent center bits on site orbits if the order is odd. A symmetric Hamilton order is an ordering of the m paired sites with one sign per site. For even total order the final tail guard fixes the final sign; for odd order the center guard requires a single independent fair center bit. Global sign reversal together with complementation of every A,G orbit bit preserves all consistency conditions. Thus the normalized Hamilton weight E[F|σ fixed]/m! is identical for either center convention and can be computed using all fair site signs and no final guard.

Choose a uniform ordering π of the t moved sites. The m−t fixed sites are distributed in t+1 gaps before, between, and after them, with every weak composition equally likely. Internal gaps receive one of three marks: 0 (direct moved contact), 1 (one named fixed midpoint), or L (two or more fixed sites). Exterior gaps are unrestricted.

All comparisons involving a fixed site inspect an orbit bit that cannot repeat elsewhere, EXCEPT the two comparisons involving the same fixed midpoint of a marked gap 1. Hence only direct moved-contact edges (gap 0) and the two edges around each midpoint (gap 1) need be included in the named ledger. A gap L gives no repeated bit: its two fixed endpoints are physically different sites. Exterior gaps cannot create any repeated read. Distinct fixed–fixed edges are unique orbits. Moved–moved repeated orbit reads can occur across several disjoint gap-0 clusters, so they must not be treated as independent: keep their actual σ-orbit IDs.

For a given ordered moved packet and gap-mark pattern, average over the signs of its t moved vertices and o fixed midpoints. Each listed adjacent edge requires one bit. If requirements on any orbit bit conflict, the relative weight is zero. Otherwise its relative probability against the independent fair-bit model is 2^(number of repeated reads). Let W_mu(pattern) be this rational average also over the moved ordering. This is a finite coefficient independent of m.

If a gap pattern has o single gaps and l long gaps (and t−1−o−l zero gaps), its number of weak compositions is exactly

    binom(m−t−o−l+1,l+1).

Indeed reserve one fixed site per single, two per long, then distribute the remaining m−t−o−2l across the l long and two exterior gaps. Use zero if there are insufficient sites. Dividing by binom(m,t), the total number of weak compositions, yields the exact formula

    W_mu(m) = [ Σ_patterns W_mu(pattern) binom(m−t−o−l+1,l+1) ] / binom(m,t).

In particular the numerator is a rational polynomial of degree t for m≥3t−2. Its highest term is exactly the all-long pattern with W=1 (no inspected orbit repeat), so W_mu(m)→1. This is a literal all-order coefficient compiler for each fixed nontrivial cycle type, not merely a big-O close-pair approximation.

## 2. Full weighted expansion

In the notation of the unweighted even-defect note, put d=sum(l_i−1), κ(μ)=dt−binom(t,2)+o(μ), z_μ=Π_i l_i^{m_i}m_i!, a=2^epsilon, b=4. The normalized unweighted contribution of μ is

    (m)_t a^(−d)b^κ(μ) b^(−dm)/z_μ.

Multiply by W_mu(m). The denominator binom(m,t) cancels EXACTLY with (m)_t=t!binom(m,t). Hence the full weighted inventory divided by its identity contribution has fixed even-defect polynomial P_{2j}(m) of degree exactly 3j, obtained by summing

    (t! a^(−d)b^κ(μ)/z_μ) Σ_patterns W_mu(pattern) binom(m−t−o−l+1,l+1)

over d=2j. The leading term agrees with the unweighted polynomial. The uniform tail bound is the same as the peer's weighted prime-tail argument: relative conditional F weight ≤2^(2t) since only at most 2t comparisons touch moved sites. For unbounded support the unweighted size tail remains summable with m replaced by 4m; bounded omitted supports have larger integer defect exponent. Consequently the remainder after defect 2J is O(m^(3J+3)4^(−(2J+2)m)). Also the entire fixed p-cycle first-prime inverse-order expansion is determined by its rational W_mu(m), not just the first correction.

## 3. Exact coefficients at first two defects

Group coefficients by (o,l), with zero-gap count implicit; the following integer table divided by the displayed denominator is Σ W_mu(pattern) for the marked counts. It includes every cycle type at defect 2 and 4.

μ=3 denominator 192, exact sign/order/pattern checks 768
    0,0: 192
    1,0: 192
    0,1: 384
    2,0: 48
    1,1: 192
    0,2: 192

μ=5 denominator 61440, exact sign/order/pattern checks 983040
    0,0: 61440
    1,0: 133120
    0,1: 245760
    2,0: 94720
    1,1: 378880
    0,2: 368640
    3,0: 30720
    2,1: 184320
    1,2: 368640
    0,3: 245760
    4,0: 3840
    3,1: 30720
    2,2: 92160
    1,3: 122880
    0,4: 61440

μ=3+3 denominator 163840, exact sign/order/pattern checks 5242880
    0,0: 167936
    1,0: 671744
    0,1: 823296
    2,0: 1067008
    1,1: 2646016
    0,2: 1638400
    3,0: 846848
    2,1: 3164160
    1,2: 3944448
    0,3: 1638400
    4,0: 336896
    3,1: 1679360
    2,2: 3145728
    1,3: 2621440
    0,4: 819200
    5,0: 54272
    4,1: 336896
    3,2: 839680
    2,3: 1048576
    1,4: 655360
    0,5: 163840

For a single 3-cycle this simplifies, for m≥4, to

    W_{3}(m)=1−(2m²−11m+16)/(4 binom(m,3)),
    (m)_3 W_3(m)=(m)_3−(3/2)(2m²−11m+16).

At m=3 the exact binomial-with-zero convention gives 1. The first inverse-order correction is therefore W_3=1−3/m+O(m^-2), with the full rational correction above; Weil's first close-pair term p(p−1)/(2m) is recovered for p=3. The leading 3-cycle weighted defect polynomial is precisely a^−2 b^4/3 times the displayed cubic.

Independent checks reproduce the peer's m3..7 single-3-cycle values and m5..7 single-5-cycle values (1,25/36,103/168), not fitted to them. The two-3-cycle case checked 5,242,880 named patterns/signs (per-cycle rotation symmetry used), including distinct cross-cluster duplicate orbit IDs.

## Replay

The code below is the exact integer replay and coefficient compiler. A same-sign adjacent comparison uses the oriented A-orbit; an opposite-sign comparison uses the unordered G-orbit. Canonical orientation bit records whether the reversed ordered orbit representative was lexicographically smaller. Every site orbit is odd, so these two directional orbits cannot coincide. The integer accumulation denominator is (#moved orders examined)·2^(2t−1).

```js
function coeff(cycles){
const t=cycles.reduce((s,x)=>s+x), sig=[];let s=0;for(let n of cycles){for(let i=0;i<n;i++)sig.push(s+(i+1)%n);s+=n}
function permute(a,cb,i=0){if(i===a.length){cb(a);return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];permute(a,cb,i+1);[a[i],a[j]]=[a[j],a[i]]}}
const n=2*t, pp=Array.from({length:n},(_,i)=>i<t?sig[i]:i);
let table=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let x=i,y=j,mi=n*n,mr=n*n;do{mi=Math.min(mi,x*n+y);mr=Math.min(mr,y*n+x);x=pp[x];y=pp[y]}while(x!==i||y!==j);if(mi===mr)throw Error("even orbit");table[i][j]=[Math.min(mi,mr),mi>mr?1:0]}
const coeff={},arr=Array.from({length:t},(_,i)=>i);let perm=0,checks=0;
permute(arr,a=>{let first=0;for(let n of cycles){if(a.find(x=>x>=first&&x<first+n)!==first)return;first+=n;}perm++;for(let pat=0;pat<3**(t-1);pat++){let p=pat,o=0,l=0,edges=[];for(let j=0;j<t-1;j++){let g=p%3;p=Math.floor(p/3);if(g===0)edges.push([a[j],a[j+1]]);else if(g===1){let f=t+o++;edges.push([a[j],f],[f,a[j+1]])}else l++}
let w=0;for(let bits=0;bits<2**(t+o);bits++){checks++;let base=new Map(),dup=0,bad=false;for(let [i,j] of edges){let si=(bits>>i)&1,sj=(bits>>j)&1,[id,rev]=table[i][j];let typ=si^sj;let v=typ?si:(si^rev);let key=id*2+typ;if(base.has(key)){if(base.get(key)!==v){bad=true;break}dup++}else base.set(key,v)}if(!bad)w+=2**dup}
let k=o+","+l;coeff[k]=(coeff[k]??0)+w*2**(t-1-o);
}});
return {cycles,t,den:perm*2**(2*t-1),coeff,checks}
}
function choose(n,k){if(n<k||k<0)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return v}
function predict(c,m){let num=0;for(let [key,v] of Object.entries(c.coeff)){let [o,l]=key.split(",").map(Number);num+=v*choose(m-c.t-o-l+1,l+1)}return [num,c.den*choose(m,c.t)]}
for (const mu of [[3],[5],[3,3]]) {
 const c=coeff(mu);console.log(c);
 for(let m=c.t;m<=10;m++)console.log(m,predict(c,m));
}
```

The displayed single-cycle integer tables use every moved ordering, while the replay below divides their numerator and denominator by the cycle length; the coefficient ratios are identical. This uses independent rotations of each nontrivial cycle to fix the first-in-order moved label from that cycle to its canonical representative, valid because these permutations centralize σ and preserve all averaged weights. It is a finite fixed-defect compiler, not a practical high-defect enumeration.

Three archive lenses from [the pinned RootPackets feedback loop](https://github.com/eliottcassidy2000/math/blob/fb207a8f9e65b2604ac491d9a100f17c6ec8fb30/07-reflections/root-packets-feedback-loop-s6.md): root-sign endpoint telescoping, closed support packets, and incidence-rank versus support. Here gap 0 is a direct named root comparison, gap 1 is an actual two-contact packet, and long gaps erase repeated-read incidence rather than merely suppressing a scalar degree. The peer's weighted omission ladder gives the exact asymptotic setting; this compiler fills all coefficients at every fixed defect. No general ordinary Hamilton-count realization is asserted.

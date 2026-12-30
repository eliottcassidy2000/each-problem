# S124 transfer: the Eisenstein three-phase danger histogram has an exact floor-sum law and a four-rung plateau

Date 2026-12-30. Source [S124](https://github.com/eliottcassidy2000/math/commit/dae8f82d2f6fa438f7e479733883bb50bc6e591c), including its reflection, script and transcript. The source identifies n^2=n−1 and n^3=−1 modulo q=Phi_6(n)=n²−n+1. This proves a joint phase law, not merely a numerological recurrence. Its scope is the fixed three rational phases, not arbitrary runner-bank closure.

For n>=3 set d_q(v)=min(v mod q,−v mod q). The three distinct phase tests up to antipodes are 1/q,n/q,(n−1)/q. For 0<=k<q/2 define the bad count J(v) = #{a in {1,n,n−1}: d_q(av)<=k}. Thus k=n−1 represents the closed clearance n/q, whereas k=n represents (n+1)/q. Over uniformly sampled v mod q, put H_j=# {v:J(v)=j}. The multiplication-by-n action rotates the three flags and has order six. Each flag has A=2k+1 bad residues; each of the three pair intersections has the same P, and the triple intersection has size T. Therefore

    (H0,H1,H2,H3) = (q−3A+3P−T, 3(A−2P+T), 3(P−T), T).

## Exact floor sums at every threshold

Write S(l,r;a,b)=sum_{x=l}^r floor((a*x+b)/q), zero for r<l. Then

    P = 1+2[S(1,k;n,k)−S(1,k;n,−k−1)]
    T = 1+2[S(1,k;n−1,k)−S(1,k;n,−k−1)
              +S(L,k;n,k)−S(L,k;n−1,q−k−1)]
    L=max(1,q−2k).

Proof: take signed x=v in [−k,k] and signed y=nv mod q. Pair membership means there is an integer j with −k<=nx−qj<=k. The integer count is the difference of the indicated floors. For the triple test, z=(n−1)v=y−x mod q. By reflection, count x>0 twice and x=0 once. With x>0, y in [−k,k], d_q(y−x)<=k exactly when either y in [x−k,k] or y in [−k,x−q+k]. The second interval exists iff x>=q−2k. They are disjoint since 2k<q; their floor counts yield the formula. The underlying lattice y=nx mod q has determinant q, basis (1,n),(n−1,−1), and the inner triple region is the hexagonal norm ball max(|x|,|y|,|y−x|)<=k; the other interval records wrapping, not an extra center. This is a discrete circle/staircase discrepancy identity for the Eisenstein phase clock, with exactly the named third coordinate rather than an independent phase approximation. Standard Euclidean floor sums evaluate every term by reciprocal reduction.

## Four-rung plateau and the exact inner orbit

For n>=4, k=n−2,n−1,n,n+1 have the SAME simultaneous-safe set size (n−3)(n−4), with histograms

| k | H0 | H1 | H2 | H3 |
| --- | ---: | ---: | ---: | ---: |
| n−2 | (n−3)(n−4) | 6n−12 | 0 | 1 |
| n−1 | (n−3)(n−4) | 6n−18 | 6 | 1 |
| n | (n−3)(n−4) | 6n−18 | 0 | 7 |
| n+1 | (n−3)(n−4) | 6n−24 | 6 | 7 |

For k<=n−2 the three bad bands intersect pairwise only at zero: for 1<=x<=n−2, nx lies in [n,q−n−1]. At k=n−1 the sole nonzero doubly bad orbit is {±1,±(n−1),±n}; its three signed phase distances are 1,n−1,n in some order. It already meets one bad band at k=n−2, meets two at k=n−1, and meets all three at k=n. At k=n+1 the additional signed residue ±(n+1) belongs to the orbit of ±(n−2), with distances n−2,n+1,d_q(2n−1)>n+1. That orbit moves from one to two flags. Both orbits have six sites. No new orbit enters the union during these four thresholds. For n>=5 the plateau is maximal: k=n−3 has H0 larger by six; at k=n+2 the orbit containing n+2 was previously entirely safe, because d_q(n(n+2))=d_q(3n−1) and d_q((n−1)(n+2))=d_q(2n−3) are at least n+2. This is strict even n=5, where the orbit has size two. At n=4 the safe set is already empty and remains so.

At n=14, q=183, the four successive histograms are (110,72,0,1), (110,66,6,1), (110,66,0,7), (110,60,6,7). The *union* observer has exactly zero change across all four rungs, yet the all-three obstruction increases sevenfold. This answers the joint-correlation motivation in the [almost-lonely overlap bound](https://github.com/eliottcassidy2000/each-problem/commit/ee2f2d6c2efe20e9b3c1d6ae2499a3aea6370e20) on this fixed rational clock. For any speed bank, the mask of each speed is determined by that speed's residue; union the masks to test whether at least one of the three times is safe for every speed, rather than using the histogram alone. No uniform LRC conjecture follows.

## Exact independent replay

The floor-sum implementation below and a separate sweep of all physical residue triples agree on 288097 threshold histograms for n=3..120.

```js
function F(N,m,a,b){let q=Math.floor(b/m),ans=N*q;b-=q*m;while(true){if(a>=m){ans+=(N-1)*N*Math.floor(a/m)/2;a%=m}if(b>=m){ans+=N*Math.floor(b/m);b%=m}let y=a*N+b;if(y<m)return ans;N=Math.floor(y/m);b=y%m;[m,a]=[a,m]}}
function sumf(l,r,q,a,b){return r<l?0:F(r-l+1,q,a,a*l+b)}
function hist(n,k){let q=n*n-n+1,A=2*k+1;let P=1+2*(sumf(1,k,q,n,k)-sumf(1,k,q,n,-k-1));let l=Math.max(1,q-2*k);let T=1+2*(sumf(1,k,q,n-1,k)-sumf(1,k,q,n,-k-1)+sumf(l,k,q,n,k)-sumf(l,k,q,n-1,q-k-1));return[q-3*A+3*P-T,3*(A-2*P+T),3*(P-T),T]}
let tests=0;
for(let n=3;n<=120;n++){let q=n*n-n+1,K=(q-1)/2,D=Array.from({length:K+2},()=>[0,0,0,0]);D[0][0]=q;let d=x=>{x=((x%q)+q)%q;return Math.min(x,q-x)};for(let v=0;v<q;v++){let a=[d(v),d(n*v),d((n-1)*v)].sort((a,b)=>a-b);for(let i=0;i<3;i++){D[a[i]][i]--;D[a[i]][i+1]++}}let c=[0,0,0,0];for(let k=0;k<=K;k++){c=c.map((x,i)=>x+D[k][i]);let h=hist(n,k);if(String(c)!==String(h))throw Error(JSON.stringify({n,k,c,h}));tests++}}
console.log(tests)
```

## Archive lenses and scope guard

- [S124 anti-golden reflection](https://github.com/eliottcassidy2000/math/blob/dae8f82d2f6fa438f7e479733883bb50bc6e591c/07-reflections/fibonacci-is-the-covering-mins-foil-not-its-lever-the-anti-golden-eisenstein-sibling-klein-S124.md): finite continued fractions in canonical form end in >=2, so the archived all-ones test was empty; the midpoint overlap proxy was not exact. The Eisenstein period survives without those proxy claims.
- [S206 universal resonance computation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc_phi6_resonance_across_n_klein_S206.py): the modulus is natural for all n, not merely 183.
- [S52 corrected comb resonance](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-13-comb-lever-is-the-eisenstein-resonance-types-of-numbers-and-tournaments-opus-20260703.md): preserves the named unit step without restoring the retracted unique-time or bounded-denominator assertions.
- [Antipodal phase observer](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/antipodal-phase-observer.md), [cubic trace Eisenstein alias](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/bring-wheel-cubic-trace-eisenstein-alias.md) and [declumped binary plateau](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/binary-plateau-declumped-all-step-phase.md) motivate the separate physical orbit and shared mask. Their mechanisms are distinct, not proofs of LRC.

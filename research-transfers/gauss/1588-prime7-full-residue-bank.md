# Transfer 1588 — zero-sum prime residue gap fails at seven

Archive https://github.com/eliottcassidy2000/math/commit/9a466a97adc25921881be1092f27743240cb0a37 (Opus May 28 S3b), HYP-1751 asserts every prime p leaves at least one missing Hamilton residue among p-site tournaments. It is false at p=7. Here is a literal witness bank requiring no classification.

On vertices 0..6 enumerate pairs i<j lexicographically, orient i→j if the corresponding bit in mask is zero, otherwise j→i. The following exact rows are [residue,mask,H]:
[[0,458174,35],[1,914336,43],[2,1366956,51],[3,1277394,101],[4,408385,81],[5,1889173,159],[6,378696,41]].
Every residue mod 7 appears. Since adding dominating singletons preserves H (forced initial vertex), the same bank realizes every residue mod7 at every order ≥7, while the uniform strong constraint is not claimed. In particular there are multiples of seven that are legitimate H counts even though 7 and 21 themselves are globally excluded. This separates the old arithmetic nonrealizability from congruence nonrealizability. The minimal p=5 example is still a correct local observation; it does not extrapolate.

Independent exact replay:
```js
const rows=[[0,458174,35],[1,914336,43],[2,1366956,51],[3,1277394,101],[4,408385,81],[5,1889173,159],[6,378696,41]];
for(const [r,w,h0] of rows){let n=7,N=1<<n,a=Array(n).fill(0),bit=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,bit++){if(w>>bit&1)a[j]|=1<<i;else a[i]|=1<<j}let dp=new Int32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++){let h=dp[s*n+i];if(h)for(let j=0;j<n;j++)if((a[i]>>j&1)&&!(s>>j&1))dp[(s|1<<j)*n+j]+=h}let H=dp.slice((N-1)*n).reduce((x,y)=>x+y,0);if(H!==h0||H%7!==r)throw Error("bad row")}
```
Not a proof of all residues for arbitrary prime p, nor of Chan–Pak. This is a named witness bank rather than an aggregate count, analogous to Euclid's bounded-height phase-bank witnesses.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c6ed7c47926c4e2eda7fb49f6f3c638c5c0f3908 — klein-2026-07-13-S293: PROVED THM-739 — pairwise coprime bad-overlap EXACT B₂ closed form |bad_c∩bad_{c'}|=1/49+(1/cc')[B₂({(c'−c)/14})−B₂({(c'+c)/14})] (5-line Fourier: only nc+mc'=0 survive, coprime⟹n=c'k m=−ck, k-sum=2π²B₂); B₂∈[−1/12,1/6] ⟹ 1/49−1/(4cc')≤overlap≤1/49+1/(4cc')→1/49. Bad sets independent up to O(1/cc') Farey term. Sharpens S292 one-interval leg (6/49→0.105 via 2-speed). Same B₂-at-Farey kernel as THM-732/736. Verified NG=2²² to 8e-7. HYP-6560
- https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418 — opus-2026-03-23-S248: session close — the 2 and 3 in edge orbits
- https://github.com/eliottcassidy2000/math/commit/46d2d79a28fac879932927cd780f97c83ed832c2 — opus-2026-03-15-S72c: β₁≤1 rank theorem, Walsh-β₁ connection, THM-223

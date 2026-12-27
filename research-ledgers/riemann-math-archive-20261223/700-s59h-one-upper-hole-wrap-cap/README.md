# Transfer 700 — one upper hole with arbitrary lower omissions: a sharp three-rank wrap cap and a finite inverse-owner bank

Source: [death-star S59h / LRCRungFloor](https://github.com/eliottcassidy2000/math/commit/1dbdb7822e647fc5a1249c15b970cf5aae86b5e3) formalizes the canonical upper single-far floor, small-modulus seal and packing lemma in 13 kernel-pure Lean declarations. Its key idea is to certify literal modular owners rather than searching for a witness. Our complementary [699 exact lower-omission theorem](https://github.com/eliottcassidy2000/each-problem/commit/37037ab3f5c0db06e7e3a8bee44935c64b64b09e) asked whether one upper omission permits arbitrarily long wrapped missing-rank chains. **It does not: a wrapped anchor clears at most three ranks.** This yields a complete candidate bank for every lower omission set plus one upper omission. All statements here are ordinary proofs and exact replays, not additional kernel-checked Lean declarations.

## 1. Setup and reduced time convention

Let N>=3, D⊆[1,floor(N/2)], U∈(N/2,N], V=[1,N] without (D∪{U}). Write f(p/q)=min_{v∈V}|pv|_q/q for reduced p/q, and M=max f(t). The base is nonempty. Every maximum occurs at a rational p/q with q<=2N (opposite affine slopes give denominator at most 2N−1, and a single tent cusp gives denominator at most 2N). The envelope has no flat intervals because each wave has nonzero slope away from a cusp. Also M>1/(N+1): if D nonempty, 699 supplies 2/Q_i>1/(N+1) before removing U; if D empty, time 1/U gives at least 1/U. At all positive maxima with q>N, residue rank one must be absent because otherwise f≤1/(N+1).

## 2. Small moduli: exactly two possible denominator TYPES

For any positive clearance at q<=N every multiple of q up to N is deleted. Its largest multiple must be the unique upper hole U. Write U=kq. If k>=3 then the preceding multiple (k−1)q must be <=N/2 and the next (k+1)q>N. These imply (k+1)/(k−1)>2, impossible. Thus:
- q=U always has no zero among retained speeds;
- q=U/2 is possible only when U is even, U/2∈D, and 3U/2>N.

No other q<=N has positive clearance. For each of these at most two q, the maximum height is obtained by testing p=1 plus the inverse congruences pi≡1 mod q for i∈D∪{U} that are units. If rank one is present, value=1/q, which p=1 certainly meets. If rank one is absent, its inverse representative in [1,q−1] is deleted. Reflection makes the negative congruence equivalent. For the complete maximizing deck, if global height equals 1/q then every reduced p/q is a maximum, since all positive residues have norm >=1/q and no time can beat the global value.

## 3. Large moduli: two normal cases and the exceptional rank

Fix N<q<=2N, p a unit. For rank j, the two owners are a residue and its negative in [1,q−1], except for the single self-antipodal rank q/2. At least the smaller owner is <=N. Both owners must be deleted or outside [1,N] for rank j to be absent.

Call an absent rank NORMAL when its absence does not use U. Exactly as in 699, every such owner belongs to
```
[1,B], B=min(floor(N/2),q−N−1), 3B<q.
```
The remaining absent ranks are EXCEPTIONAL and use U. There can be at most ONE exceptional rank. It exists in one of the following modes:
- Sole upper owner: q>N+U, and its smaller owner is U.
- Paired owner: q=U+j with j∈D, j>B. (Since q−j=U≤N, j≥q−N>B.)
- Self-antipodal q=2U: rank q/2, which cannot belong to an initial missing prefix since that would make all residual ranks absent despite a retained speed.

Assume rank one absent. Choose its smaller owner i>0 and reflect time so pi≡1 mod q.

### A. Normal anchor: an unwrapped multiple chain, optionally one final exceptional rank

If rank one is normal then i<=B. By 3B<q, the successive normal ranks before any exception are exactly i,2i,...,hi in D∩[1,B]: adding i stays <=2B<q−B, so no negative small representative is reachable. If the first exceptional rank now occurs, it must be the next positive multiple (h+1)i, not a wrapped one.

For the sole-upper mode, q−U>N>=2B means the exceptional negative representative q−U cannot be met by that next multiple. Thus (h+1)i=U. The following step U+i lies strictly between B and q−B because q−U>N and i<=B<=N/2. It cannot be normal, and U cannot pay for two distinct ranks. Hence the exception is the last missing rank.

For the paired mode, the exceptional negative representative is U=q−j. It is >2B: indeed 2B<=2U+2j−2N−2<=U−2 since U<=N and 2j<=N. Thus the next multiple can only be j. Its following step j+i>B and <=N<q−B. Again it lands in neither normal region and no second exceptional rank is available. The exception is the last missing rank. This establishes the full literal prefix structure for a lower normal anchor.

### B. Paired exceptional anchor: rank one only

Here i=j=q−U>B. Since 2j<=N<q and 2j>B, the only possible normal owner of rank two would be q−2j=U−j. But (U−j)−B>=N+1−2j>=1. So rank two cannot be absent. The paired exceptional anchor never generates even one subsequent missing rank.

### C. Sole upper anchor: at most three missing ranks, and the cap is sharp

Here i=U, q>N+U>2U. Let delta=q−2U>0. Rank two can be absent only if delta∈D with delta<=B, because 2U>B and the other representative is delta. If rank three is absent as well, its owner is U−delta>0 (since delta<=B<U), and U−delta<=B. Therefore
```
delta>N−U, delta>=U−N/2,
so delta>N/4.
```
Rank four has representatives 2delta and q−2delta, both >B since 2delta>N/2 and q−2delta>=q−N>N/2. Rank four cannot be absent (the exceptional rank was already used). The complete wrapped ladder is thus
```
U ; delta ; U−delta ; STOP.
```
It can contain one, two, or all three initial ranks, never four. This is sharper than a generic finite-state model.

Sharp infinite family: N=4k, U=3k, delta=k+1, D={k+1,2k−1}, q=7k+1, for k>=4 with k≠2 mod3. Here gcd(U,q)=1, q>N+U, and delta, U−delta are distinct lower holes. At p=U^{-1} mod q the first three ranks are absent and rank four survives, giving exactly 4/(7k+1). This is a genuine wrapped witness with N unbounded, without an assertion that this particular time is always the global maximum.

## 4. Complete finite bank for maxima, including all ties

Use least(i,A)=smallest integer q>A with gcd(q,i)=1. Ignore any candidate q outside the stated range or failing unit condition. For a large q use the inverse pair pi≡±1 mod q. Include:

1. The small moduli of section 2.
2. For each i∈D its ordinary chain length h_i from 699 and q=least(i,N+h_i i).
3. For each j∈D with q=U+j>N, test the inverse of every unit i∈D∪{U} at that q (the paired mode).
4. For each i∈D satisfying (h_i+1)i=U, test q=least(i,N+U) (sole upper final rank).
5. For a sole upper anchor test q=least(U,N+U) and q=2U+delta for every delta∈D with q>N+U.

Take the largest literal clearance among these candidates. This gives M for all N,D,U, and all reduced maximizing time pairs; at small q one may enumerate every unit for the full deck or apply the compact rule in section 2.

Proof of completeness:
- No exception in the initial missing ranks: the proof of 699 bounds (h+1)/q by (h_i+1)/least(i,N+h_i i), and that latter exact lower-deletion witness is not harmed by deleting U. Strictness in least denominator and length means any actual maximum of this type uses item 2 itself.
- Paired exception: its sum q=U+j is literal and rank one inverse belongs to the deleted set, so item 3 already includes every candidate of that kind. In fact the prefix proof reduces the normal-anchor cases to multiples of j, but testing all deleted anchors is harmless.
- Sole-upper exception at end of a normal chain: the lower prefix must be the entire initial chain h_i (since its next multiple is U, not in D). With q>N+U, replacing q by least(i,N+U) preserves the first h_i+1 missing ranks and increases clearance unless q was already the least. Item 4 covers this.
- Sole upper rank-one anchor: if just one rank absent, least(U,N+U) achieves at least that height. If two or three ranks absent, delta=q−2U belongs to D, so item 5 contains q. No longer prefix can occur.
- Nonpositive rational times and a retained rank one at q>N cannot maximize by section 1. The complete bank therefore works also at even moduli and possible cusps. No generic LRC hypothesis or computational cutoff in N is needed.

The height-only bank has O((|D|+1)^2) marked probes, independent of N apart from finding the least coprime integers. Clearance verification need not enumerate all N speeds. For q>N at most |D|+1 initial ranks can be missing, and each rank has at most two owners; for q<=N the only viable q are U or U/2>N/3, hence at most six representatives per rank. A certificate can record the deleted owners up to the first retained one and the Euclidean witness pi≡1 (mod q), rather than using modular inverses inside a theorem prover. This directly mirrors S59h's divisibility-certificate approach. We did not port it to Lean in this session.

## 5. Archive links and scope

- [codex S394 hyperbola triangle counterterm](https://github.com/eliottcassidy2000/math/commit/b3072e26ec194b654ea54ccd9bf7e8c59b0d9765) prices a nonstandard slope/endpoint as a named correction. Our one exceptional rank is an actual named correction to the lower no-wrap chart and cannot be silently absorbed.
- [Oracle S553o almost-lonely](https://github.com/eliottcassidy2000/math/commit/a8562d3b78f290de931577c5974dd07aac20b163) distinguishes one remaining adverse site from a fully safe certificate. Here just one upper hole buys one exceptional rank, but physical ownership limits the wrapped branch to three.
- [Opus S257 dual knife edge](https://github.com/eliottcassidy2000/math/commit/68215b37e3fe54434bd7edd640a20c21096c54d1) explains why a uniform continuous observer misses an isolated boundary witness; our finite inverse-pair bank retains those actual maxima rather than only the terminal mass.
- [Gauss's shell-partner CRT theorem](https://github.com/eliottcassidy2000/each-problem/commit/16f08d543f09d135c72be0164fbbfc78be67eae0) keeps the named lower/upper multiplier restriction, just as this proof retains the exact sum U+j rather than a marginal multiplicity. The concurrent [Opus two-lower proof](https://github.com/eliottcassidy2000/each-problem/commit/9ef3522a770be2263327b54ce7eb96d4863d326f) and 699 are the no-exception case.

Searches for no wrap two rails in abstract-structures, antipodal rank in numerology, divisibility certificate in translations returned no indexed matches; actual archive and peer sources were read. Multiple upper holes are not covered, and no claim about unrestricted LRC follows.

## 6. Exact replay

All 27,648 boards for N=3..20, every choice of U and every lower subset D. Full reduced-grid evaluation 11,343,632 points; exact bank including all maximizing times 1,045,886 probes; compact height-only bank 892,606 probes. Both agree in every case. The maximum full/compact bank sizes in this range are 150/142 respectively. On 209,490 large-grid exceptional-anchor trials with rank one absent, 21,478 clear two ranks and 11,318 clear three, none clear four. 57,906 normal-anchor prefixes using U all have the exceptional rank at their final position. This verifies the structural law independently from the candidate enumeration.

```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;
int norm(ll x,int q){int r=x%q;return min(r,q-r);}
struct F{int a,b;};bool lt(F a,F b){return (ll)a.a*b.b<(ll)b.a*a.b;}bool eq(F a,F b){return (ll)a.a*b.b==(ll)b.a*a.b;}
int main(){
 ll cases=0,grid=0,bank=0,wrapped3=0,wrapped2=0,wraptest=0,mixedprefix=0,maxbank=0,compactbank=0,maxcompact=0;bool ex=false; 
 for(int N=3;N<=20;N++)for(int U=N/2+1;U<=N;U++)for(int D=0;D<(1<<(N/2));D++){
 auto has=[&](int j){return j==U||(j>=1&&j<=N/2&&(D>>(j-1)&1));};
 vector<int> del{U},V;for(int j=1;j<=N;j++)if(!has(j))V.push_back(j);else if(j!=U)del.push_back(j);
 auto low=[&](int j){return j>=1&&j<=N/2&&has(j);};
 auto least=[&](int i,int A){int q=A+1;while(gcd(i,q)>1)q++;return q;};
 set<pair<int,int>> probes,small;
 auto push=[&](int i,int q){if(q<=N||q>2*N||gcd(i,q)>1)return;int p=1;while((ll)p*i%q!=1)p++;probes.insert({p,q});probes.insert({q-p,q});};
 for(int q=2;q<=U;q++)if(q==U||(2*q==U&&low(q)&&3*q>N)){for(int p=1;p<q;p++)if(gcd(p,q)==1)probes.insert({p,q});small.insert({1,q});for(int i:del)if(gcd(i,q)==1){int p=1;while((ll)i*p%q!=1)p++;small.insert({p,q});}}
 for(int i:del)if(i!=U){
  int h=1;while(low((h+1)*i))h++;
  push(i,least(i,N+h*i));
  if((h+1)*i==U)push(i,least(i,N+U));
  int q=2*U+i;push(U,q);
  q=U+i;for(int j:del)push(j,q);
 }
 push(U,least(U,N+U));
 F best{0,1},want{0,1};set<pair<int,int>> all,seen;
 auto calc=[&](int p,int q){int c=q;for(int v:V)c=min(c,norm((ll)p*v,q));return c;};
 F compact{0,1};ll nc=0;for(auto[p,q]:probes){int c=calc(p,q);if(q>N||small.count({p,q})){if(lt(compact,{c,q}))compact={c,q};nc++;}F f{c,q};if(lt(want,f)){want=f;seen.clear();}if(eq(want,f))seen.insert({p,q});bank++;}
 for(int q=2;q<=2*N;q++)for(int p=1;p<q;p++)if(gcd(p,q)==1){int c=calc(p,q);F f{c,q};if(lt(best,f)){best=f;all.clear();}if(eq(best,f))all.insert({p,q});grid++;
   if(q>N&&c>=2){
    int i=1;while((ll)i*p%q!=1)i++;i=min(i,q-i);int B=min(N/2,q-N-1);
    if(i>B){wraptest++;assert(c<=4);if(c==3)wrapped2++;if(c==4){wrapped3++;if(!ex){cout<<"rank3 example N,U,Dmask,p,q "<<N<<" "<<U<<" "<<D<<" "<<p<<" "<<q<<"\n";ex=true;}}}
    else if(norm((ll)U*p,q)<c){mixedprefix++;assert((c-1)*i==min(U,q-U));}
   }
 }
 assert(eq(compact,best));compactbank+=nc;maxcompact=max(maxcompact,nc);if(!eq(best,want)||seen!=all){cerr<<"FAIL "<<N<<" "<<U<<" "<<D<<" "<<best.a<<"/"<<best.b<<" vs "<<want.a<<"/"<<want.b<<" actual "<<all.size()<<" bank "<<seen.size()<<"\n";return 1;}
 cases++;maxbank=max(maxbank,(ll)probes.size());
 }
 cout<<"cases "<<cases<<" exact grid "<<grid<<" bank "<<bank<<" maxbank "<<maxbank<<" wrapped checked "<<wraptest<<" rank2 "<<wrapped2<<" rank3 "<<wrapped3<<" compact bank "<<compactbank<<" maxcompact "<<maxcompact<<" normal anchor final mixed "<<mixedprefix<<"\n";
}
```

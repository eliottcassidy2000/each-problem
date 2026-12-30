# S7067 — 30 infinite fifth-depth rails, all 32 for the first four seed rungs

Source: [signed_children_42_four_levels_20261207](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_children_42_four_levels_20261207/README.md), README and verify.cjs fully read and replayed (31 profiles, 14 direct exceptions). This extends [S7066's 29-bank](https://github.com/eliottcassidy2000/each-problem/commit/7a7dd9dff9aa75923a9957e276b6f084f8f6e496), not an unrestricted proof of Chan–Pak.

For h=9+21*2^k, k>=1, depth five of h→2h±1 consists of a+21*2^(k+5), a odd in [257,319]. Exactly **30 of the 32 intercepts now have a certified construction for every k>=1** (not an assertion that the other two fail). All 32 are certified for k=1,2,3,4.

New infinite profile: a=277, j=6, marks 68, rows [506,504,403,372,224,68,132,40,240], H=501, D=224, R=1344. For k>=2 choose k-1 spacers. For k=1 the direct 1621 witness below applies. For all 30 profiles use s=k+5-j if s>=1; otherwise use the finite direct bank below. Missing infinite profiles remain a=293,319, for k>=5. No conclusion about arbitrary signed growth.

## Boundary at s=0
The terminal formula is H(C)-D(M)+2^s R(M) for s>=1. At s=0 it is H(C)-D(M)+R(M)-E(M), where E counts complete core paths ending in M. Indeed the terminal-last paths no longer have a final spacer to enter the terminal; all core paths whose last vertex is marked become unusable. Every earlier terminal position still splits into the same two directed paths and subtracts D for the forbidden empty-spacer predecessor. In particular the naive s=0 substitution fails already for a=257 (prediction 593, actual 537, loss 56). The new finite bank repairs this rather than extrapolating the positive-spacer identity.

## Exact profile bank
Outgoing bitmasks are indexed from zero. A mark bit reverses the core-to-terminal arc. R is the marked suffix-start ordered two-path-partition sum, D the joint marked prefix-end/suffix-start count.
|a|j|m|rows|
|--:|--:|--:|---|
|257|4|64|126,232,202,112,230,4,160,41|
|259|4|128|210,224,179,231,170,65,20,96|
|261|6|144|234,212,17,214,161,14,52,100|
|263|4|8|118,204,208,21,194,222,136,9|
|265|6|9|42,80,163,6,141,218,29,75|
|267|6|160|170,164,89,146,131,92,155,36|
|269|6|65|6,184,194,85,229,141,35,73|
|271|6|20|242,68,57,131,138,154,188,6|
|273|5|8|232,5,209,198,171,206,146,2|
|275|5|4|8,149,169,50,69,147,175,25|
|277|6|68|506,504,403,372,224,68,132,40,240|
|279|4|1|80,125,33,21,164,201,28,79|
|281|4|4|242,164,17,183,66,212,142,20|
|283|5|32|10,80,19,166,9,23,189,55|
|285|5|64|234,8,75,48,135,214,154,14|
|287|7|144|20,297,186,401,34,9,191,51,245|
|289|8|44|56,153,171,80,4,346,407,57,159|
|291|4|128|188,237,200,224,46,196,17,80|
|295|6|192|218,228,105,178,102,129,40,84|
|297|6|192|174,124,160,196,13,216,149,18|
|299|4|128|214,240,98,231,44,193,144,20|
|301|6|20|52,69,112,167,74,82,137,55|
|303|4|1|10,60,9,192,13,157,55,87|
|305|6|132|164,181,152,3,105,140,47,88|
|307|4|128|138,80,139,130,173,79,157,34|
|309|6|72|186,96,139,162,46,68,29,114|
|311|6|144|24,77,201,208,166,79,17,99|
|313|6|96|168,205,65,52,167,6,57,108|
|315|4|8|170,148,169,2,141,154,63,72|
|317|5|8|166,52,248,83,1,88,19,122|

## Direct finite witnesses (all needed through k=4)
|H|rows|
|--:|---|
|1605|482,468,233,163,333,210,8,336,108|
|1609|54,316,504,241,160,320,403,291,25|
|1611|174,124,152,32,361,452,141,282,79|
|1613|278,316,504,81,160,457,275,331,24|
|1615|414,176,290,374,356,385,167,284,66|
|1621|54,316,504,465,160,456,275,323,17|
|1631|172,125,144,36,361,452,141,282,79|
|1633|138,492,321,436,71,469,137,276,81|
|1637|482,468,233,419,365,194,264,336,36|
|1639|374,444,248,449,40,456,274,337,20|
|1641|252,365,248,80,290,392,432,282,13|
|1645|246,316,504,321,168,456,274,330,17|
|1649|246,316,504,449,168,456,274,322,17|
|1653|222,240,378,370,416,449,400,268,3|
|1655|482,340,233,419,365,130,296,338,36|
|1657|374,300,488,449,174,456,402,259,16|
|1663|186,328,235,240,230,386,417,258,29|
|2975|510,1004,208,884,98,452,768,856,20,309|
|2977|566,920,1018,721,896,218,915,513,681,32|
|2981|100,149,432,151,353,394,46,337,75|
|3007|1010,876,1009,757,290,448,656,786,584,48|
|5665|434,676,929,823,486,832,911,808,514,17|
|5669|702,504,10,224,364,324,261,372,525,254|
|5695|424,893,745,448,237,776,929,802,20,281|
|11045|172,125,656,548,873,964,653,794,79,259|
|11071|996,229,800,599,7,856,660,316,602,146|

The profile search included 20,000 uniform/extension nine- and ten-site cores (16,364,000 marks) followed by 25,000 sparse random cores, with the new 277 profile found in the latter. Direct witnesses came from seeded sparse and local-flip search. Search failures are not exclusions. Independently recounted all 30 profiles at s=1,2,3 (90 literal expanded tournaments) and 28 direct witnesses (118 checks, including three redundant finite checks). The original archive replay also passed. For reproducibility a simple endpoint DP is:
```js
function H(r){
 const n=r.length,F=(1<<n)-1,dp=new Int32Array((F+1)*n);
 for(let mask=1;mask<=F;mask++)for(let i=0;i<n;i++)if(mask>>i&1){
  const m=mask^(1<<i);if(!m){dp[mask*n+i]=1;continue}
  for(let j=0;j<n;j++)if((m>>j&1)&&(r[j]>>i&1))dp[mask*n+i]+=dp[m*n+j];
 }
 let h=0;for(let i=0;i<n;i++)h+=dp[F*n+i];return h;
}
```
For the all-k claim the proof is the archived ordered-partition identity, not polynomial interpolation of three tests. The full marked-core table independently verifies H-D=a and R=21*2^j via the archived subset partition recurrence.

Three archive lenses:
* [Conway refinement / 315 obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/conway_refinement_chanpak_cut_poset_20261207/README.md): exact divisibility on scalar heights fails to lift to actual ordered joins.
* [Signed square hinge / aliquot 20](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/marked_24_fork_aliquot_and_signed_hinge_20261207/README.md): positive mixed divisor charge versus negative tournament charge. The zero-spacer boundary is another literal correction not seen by formal scalar substitution.
* [Primitive Pell forks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_chanpak_primitive_pell_20261207/README.md): 7/21 is a norm clock, not a physical ordered-join factor.
Peer connection: [Gauss's marked inertia tariff](https://github.com/eliottcassidy2000/each-problem/commit/405814500653ec6fcc15387ef20e5abb4a775874) also distinguishes numerical index from existence of the literal split; here s>=1 is the actual terminal interface.

Next: target the two remaining fifth-layer intercepts with constrained core search and additional two-apex grammars. The four-level theorem in the archive stays intact.

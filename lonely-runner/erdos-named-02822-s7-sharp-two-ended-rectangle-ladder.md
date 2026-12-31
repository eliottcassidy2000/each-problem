# Transfer 540 (logical 2822): the S7 three-cluster ladder admits factor-two separation

Source [kind-pasteur 2026-07-02 S7](https://github.com/eliottcassidy2000/math/commit/1c20c0d6d63079247a884367f25aa8552cb62509), specifically [LRCLadderPack.lean](https://github.com/eliottcassidy2000/math/blob/1c20c0d6d63079247a884367f25aa8552cb62509/04-computation/lean/TournamentH7/TournamentH7/LRCLadderPack.lean) and [LRCWitnessCert.lean](https://github.com/eliottcassidy2000/math/blob/1c20c0d6d63079247a884367f25aa8552cb62509/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessCert.lean). The merge receipt actually changes just the header; the pinned source has the concrete row (50,2200,100000), but the advertised quantified family section contains only a heading. We do not treat that heading as a compiled theorem. Instead we prove a substantially stronger explicit all-height family by replacing rigid whole-window transport with the exact two-ended interval operator.

## The exact interval lemma

On the real line let a periodic safe bank be the union of closed intervals [k+a,k+a+w], k integral, 0<w≤1. For 0≤z≤w, every closed interval of length D contains a closed subinterval of length z lying in one safe bank interval provided D≥1−w+2z. This is sharp for D<1−w+2z: center the interval in the middle of a bad gap, so its overlap on each adjacent safe side is less than z (for z=0 use an interval strictly contained in the open bad gap). For the positive assertion, if the longest overlap is <z, the interval cannot contain a full safe band and can meet at most two consecutive safe banks with a single gap between, hence its length is strictly less than 1−w+2z. The z=0 case follows directly by absence of any safe point. For w=1 the chosen named intervals still have seams at the integer translates; the guarantee is for a subinterval in ONE named bank interval, not merely in the union.

Suppose all P small speeds are safe on an initial time interval I, and for every cluster O_i there is a fixed closed phase interval [a_i,a_i+w_i] such that ||c-o t||≥h on the whole rectangle c in this phase interval, t in I, o∈O_i. A time window J⊂I of length d contains a subwindow of length z/V_i safe for the actual cluster {V_i-o}, whenever V_i d≥1−w_i+2z and z≤w_i (apply the lemma to V_i J). Crucially the rectangle guarantees safety at the actual t, without any derivative assumption. Keep this subwindow and repeat.

For three levels with V2≥rV1 and V3≥sV2, choose z2=(1−w3)/s, z1=(1−w2+2z2)/r. Conditions z2≤w2, z1≤w1, and V1|I|≥1−w1+2z1 suffice; the last level requires only a safe point. This gives an exact backward, arbitrary-depth budget recursion, with z_d=0, z_i=(1−w_{i+1}+2z_{i+1})/r_{i+1}. It is sharp as a local interval-length-only operator, not a claimed optimal physical separation for the whole runner problem.

## Three concrete infinite families

Let P={1,2}, O1={0,1,2}, O2={0,1,3}, O3={0,1,2,4,7}, h=1/14. All numbers in the next table are in units 1/1400 except N and ratios. Each phase rectangle is certified by the endpoint test: for offset o, with time window [L,H] and phase window [A,B], find the integer k with [A−oH,B−oL]⊂[1400k+100,1400k+1300]. Small speeds are checked similarly with c=0 (or directly t,2t in the safe band).

| time I | phase1 | phase2 | phase3 | V1≥N | V2/V1≥r | V3/V2≥s | 1400z1 | 1400z2 |
|--|--|--|--|--:|--:|--:|--:|--:|
| [100,140] | [380,1300] | [520,1300] | [1080,1300] | 57 | 2 | 2 | 900 | 590 |
| [100,160] | [420,1300] | [580,1300] | [1220,1300] | 31 | 3 | 2 | 2000/3 | 660 |
| [470,600] | [100,370] | [700,1300] | [100,370] | 13 | 8 | 2 | 965/4 | 565 |

First row: 1400w=(920,780,220); 2*590=1180, 2*900=620+1180, and 57*40=480+1800=2280. Thus equality at the local budget is permitted, and **every integer V1≥57, V2≥2V1, V3≥2V2** gives a common 1/14 witness (13 distinct positive speeds). Second row: 31*60=1860≥520+4000/3. Third: 13*130=1690≥1130+965/2. All phase lengths dominate the required retained window lengths. These are literal unbounded parameter families, not just the original isolated row or a grid check. The [previous S6 full-family theorem](https://github.com/eliottcassidy2000/each-problem/commit/c80aa36b5cdc84a4292012bcb52cfc3e0399a482) trades much wider shape generality for ratios≥801; the present packing adapts to the named shape.

Exact replay of the 33 offset cells and six small-speed bands (no floating decision arithmetic):
```js
const O=[[0,1,2],[0,1,3],[0,1,2,4,7]];
const rows=[{"lo":100,"hi":140,"windows":[[380,1300],[520,1300],[1080,1300]],"V":57,"r":2,"s":2},{"lo":100,"hi":160,"windows":[[420,1300],[580,1300],[1220,1300]],"V":31,"r":3,"s":2},{"lo":470,"hi":600,"windows":[[100,370],[700,1300],[100,370]],"V":13,"r":8,"s":2}];
for(const row of rows){
  const {lo,hi,windows,V,r,s}=row;
  for(const z of [1,2]) if(z*lo<100||z*hi>1300)throw Error("small");
  for(let i=0;i<3;i++) for(let o of O[i]){
    const [A,B]=windows[i],l=A-o*hi,u=B-o*lo,k=Math.floor((l-100)/1400);
    if(l<1400*k+100||u>1400*k+1300)throw Error("band");
  }
  const [a,b,c]=windows.map(([A,B])=>B-A);
  const yNum=1400-c, xNum=(1400-b)*s+2*yNum;
  if(yNum>b*s || xNum>a*r*s || V*(hi-lo)*r*s < (1400-a)*r*s+2*xNum)throw Error("budget");
}
```
Three lenses: [LRC row/column recursion](https://github.com/eliottcassidy2000/math/blob/439f5aa718184103728ed8525993375cad1ec6da/05-knowledge/hypotheses/HYP-1881-lrc-column-row-recursion.md) (keep both sides), [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) (the phase box must pay actual endpoint movement), and [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431) (mark the seam rather than lose it in a scalar). Peer [Gauss's size-specific separated clusters](https://github.com/eliottcassidy2000/each-problem/commit/1050b5043ea485f0c16ab90325988edf38a51c7d) motivates replacing generic slack by tailored footprints. Not unrestricted LRC14; no new Lean replay claimed.

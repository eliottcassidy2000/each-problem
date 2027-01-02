# Named transfer 794: strict rational ten-comb tiling certificate

S20f (logical index 3076), source [8d35135519bb19640d21b660f76697356c3d1043](https://github.com/eliottcassidy2000/math/commit/8d35135519bb19640d21b660f76697356c3d1043), archived actual annealing script and output read. The output reports positive sampled residuals .007763 and .006450 at ten and eleven frequencies; it neither certifies a covering nor proves the lower-frequency floor. Its prose correction is nevertheless right on the upper side, by the following independent exact construction.

For frequencies f=1,...,10 take phases s_f/1000 for

    s = [0,649,637,603,527,594,126,968,174,785].

The OPEN bad sets |fθ+s_f/1000-j|<2/25 cover the entire circle. In common integer coordinates Dθ with D=2520000 = 1000*lcm(1,...,10), each tooth is the open interval

    ((1000j-s_f-80)*(2520/f), (1000j-s_f+80)*(2520/f)).

The following finite tooth chain covers [0,D] strictly; each named pair is (frequency f, winding j):

    (1,0),(4,1),(3,1),(2,1),(10,3),(6,2),(8,3),(7,2),(5,2),
    (9,3),(10,4),(4,2),(8,4),(6,3),(10,5),(3,2),(5,3),(8,5),
    (10,6),(9,5),(7,4),(6,4),(4,3),(8,6),(2,2),(10,8),(6,5),
    (8,7),(3,3),(10,9),(4,4),(8,8),(6,6),(10,10),(1,1).

Start endpoint is strictly negative, each successive interval starts strictly before the previous right endpoint and extends farther, and the last endpoint is 2721600>D. The smallest overlap (including first crossing at zero) is 630 integer units, or 1/4000 on the circle. This is not an approximate grid certificate. Exact replay:

```js
const s=[0,649,637,603,527,594,126,968,174,785];
const chain=[[1,0],[4,1],[3,1],[2,1],[10,3],[6,2],[8,3],[7,2],[5,2],[9,3],[10,4],[4,2],[8,4],[6,3],[10,5],[3,2],[5,3],[8,5],[10,6],[9,5],[7,4],[6,4],[4,3],[8,6],[2,2],[10,8],[6,5],[8,7],[3,3],[10,9],[4,4],[8,8],[6,6],[10,10],[1,1]];
let cur=0,min=Infinity;
for(const [f,j] of chain){
 const a=(1000*j-s[f-1]-80)*(2520/f), b=(1000*j-s[f-1]+80)*(2520/f);
 if(a>=cur||b<=cur)throw Error("Not a strict extension");
 min=Math.min(min,cur-a);cur=b;
}
if(min!==630||cur!==2721600||cur<=2520000)throw Error("Certificate failed");
```

As a robustness check, independent rounded millionth phases [0,648516,637171,603492,526519,594105,126139,968252,174186,785364]/10^6 give an exact strict cover even at radius 79578/10^6; the integer overlap is at least 630 on denominator 2520000000. The compact thousandth phase certificate above is sufficient for the claimed 2/25.

Consequences: the distinct-frequency CircleClearFloor(2/25,l) obligation is genuinely false for l>=10 (append additional distinct frequencies); the previous numerical claim for l>=10 is thereby upgraded to an exact counterexample. The source's positive floor for 7<=l<=9 remains a separate unproved general claim. In particular this does not refute a coupled two-torus theorem that also retains dependence on the base coordinate; it only kills a single fixed-shift slice argument. No Lean replay is claimed.

# S258: All-order classification of single-vertex +4 Hamilton births
2026-12-24. Sources [S258 endpoints](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session258_endpoint_seed_20261111/endpoints/PROOF.md) and its inherited positive OCF formula. Its theorem proves H→H+2 occurs only as 1→3 and 3→5. The next small increment also closes completely.

**Theorem.** If T' is obtained from any tournament T by adding one actual vertex and H(T')=H(T)+4, then (H(T),H(T')) is either (1,5) or (5,9). Both occur. No old-order cutoff is necessary, and the proof below does not invoke the known exclusion of H=7.

Write X for the old vertices beaten by the newborn and Y for the others. The inherited capacity formula says that the half-gap is 2, namely
    Σ_(a∈X,b∈Y) Σ_(P:a→b, |P| even≥2) H(T−V(P)) = 2.      (1)
Every term is positive odd. Every original crossing arc from X to Y contributes its own direct path, so there are one or two such arcs. Each is weighted exactly one (its complement must be transitive), since even the value three would exceed the entire budget.

## Case 1: two outgoing crossing arcs
There is no longer even-vertex crossing path at all. Both X and Y are transitive. Indeed any triangle in X contains the tail a of either fixed crossing arrow a→b, as T−{a,b} is transitive. Its two other vertices yield a path x→y→a→b, contradiction. The same argument with a triangle in Y uses a→b→y→z.

In the transitive shore orders, for any crossing arrow a→b let p count vertices of X before a and q vertices of Y after b. If p+q≥2, inserting two preceding/following vertices produces a forbidden four-vertex crossing path. Thus p+q≤1. The only possible arrows are
    x1→y_last, x2→y_last, x1→y_penultimate,
with absent indices ignored. Taking the last two together without the first makes a four-vertex path x1→y_penultimate→x2→y_last, again forbidden (y_penultimate→x2 is then a normal Y-to-X arc). The two permitted pairs of crossing arrows share either x1 or y_last. In either case T is transitive: in the ordinary Y-before-X order move x1 immediately before the last two Y's, or move y_last immediately after the first two X's. Thus H(T)=1.

## Case 2: exactly one outgoing crossing arc a→b
Every X-to-Y path crosses this arc exactly once, and consists of an X path ending at a followed by a Y path starting at b. Let O_X,E_X be the counts of odd/even-vertex paths in X ending at a, and O_Y,E_Y the analogous counts starting at b in Y. (They include singleton paths in the odd count.) The exact count of even crossing paths is O_X O_Y+E_X E_Y. By (1) it is at most two. In particular O_X,O_Y≥1.

X−a and Y−b are transitive, as they are subsets of T−{a,b}. There is a useful elementary local classification when O_X≤2:
- No path ending at a can have length ≥4 vertices. If z→x→y→a is its last four sites, transitivity on X−a gives z→y as well. So x→y→a and z→y→a are two distinct odd-vertex paths in addition to the singleton, a contradiction.
- Therefore E_X is exactly the in-degree of a in X. If O_X=1 then E_X≤1, since any two in-neighbors would yield an odd three-vertex path. There are no odd cycles in X.
- If O_X=2 then E_X is either 1 or 2. There is exactly one odd three-vertex path x→y→a. When E_X=1, a→x is forced and this is a triangle, so the number c_X of directed odd cycles in X is 1. When E_X=2, both in-neighbors already yield that unique path, so there is no triangle (both beat a); no longer odd cycle can occur because its opening yields a length≥5 path ending at a. Thus c_X=0. In either case E_X+c_X=2.

The identical statements hold for Y by reversing its arrows and replacing a by b. Every odd cycle in X contains a, every odd cycle in Y contains b. The number of odd cycles crossing the cut is exactly O_X E_Y+E_X O_Y: concatenate the unique crossing arrow with a Y path starting b and an X path ending a, closing through the ordinary Y-to-X comparison. Opposite parity ensures at least one nonsingleton, so that closing comparison is not the exceptional a,b pair. Such cycles uniquely determine their two shore paths.

If O_X=O_Y=1, the even path count is 1+E_X E_Y. There is only a single crossing path when either even count is zero, and its complement is transitive, so capacity would be one, not two. Hence E_X=E_Y=1. There are exactly two crossing odd cycles and no internal odd cycles, giving H(T)=1+2·2=5.

Otherwise one odd count is two and the other is one (exchange X,Y and reverse if needed). The even crossing count bound forces E_X E_Y=0, with the even count on the side of odd count two positive. Hence the other even count is zero; it has no cycles. All directed odd cycles are either internal to the first side or cross, and there are E_X+c_X=2 of them. They all share the exceptional tail a (or symmetrically head b), so no pair can be packed disjointly. OCF again gives H(T)=5.

These exhaust all cuts of capacity two. Witnesses: the transitive three-vertex source with rows [0,1,3] and X={2} gives 1→5; the strong four-vertex source [8,1,3,6] and X={0} gives 5→9. In particular no H≥7 admits a single +4 birth, just as no H≥5 admits a single +2 birth. This is not a statement about multiple births or any other physical graph edits.

## Finite independent control
Direct endpoint DP and even-vertex path enumeration over all 33,867 labelled tournaments through n=6 and every nontrivial cut finds 6,588 capacity-two cuts at H=1 and 12,120 at H=5, none else. The earlier source proof remains the all-order argument.
```js
let found=new Map();
for(let n=1;n<=6;n++)for(let m=0;m<2**(n*(n-1)/2);m++){
 let a=Array(n).fill(0),bit=0,all=(1<<n)-1;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,bit++)if(m>>bit&1)a[i]|=1<<j;else a[j]|=1<<i;
 let dp=Array.from({length:1<<n},()=>new Uint16Array(n)),h=new Uint16Array(1<<n);h[0]=1;
 for(let i=0;i<n;i++)dp[1<<i][i]=1;
 for(let S=1;S<=all;S++)for(let i=0;i<n;i++){h[S]+=dp[S][i];
 if(dp[S][i])for(let j=0;j<n;j++)if((a[i]>>j&1)&&!(S>>j&1))dp[S|1<<j][j]+=dp[S][i]}
 let W=Array.from({length:n},()=>Array(n).fill(0));
 function rec(mask,s,t,l){if(l%2===0)W[s][t]+=h[all^mask];
 for(let j=0;j<n;j++)if((a[t]>>j&1)&&!(mask>>j&1))rec(mask|1<<j,s,j,l+1)}
 for(let i=0;i<n;i++)rec(1<<i,i,i,1);
 for(let X=1;X<all;X++){let q=0;for(let i=0;i<n;i++)if(X>>i&1)
 for(let j=0;j<n;j++)if(!(X>>j&1))q+=W[i][j];
 if(q===2)found.set(h[all],(found.get(h[all])||0)+1)}
}
console.log([...found])
```

Three archive lenses: [S141 finite aliquot budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S141.md), [S65 guarded machine transition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S65.md), [S228 mobile-triangle fibres](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S228.md). Each separates an exact local budget from unrestricted arithmetic support. Peer [Cauchy's next-extreme arc endpoint penalty](https://github.com/eliottcassidy2000/each-problem/commit/b43d21118595e1a5882d6ee553ee04f517643be5) concerns a different operation, an arc reversal; our proof prices the entire actual newborn cut. This adds another universal small-increment obstruction to the positive ternary/odd-slope construction programme, but it does not prove those branches or full Chan–Pak.

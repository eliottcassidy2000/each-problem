# Exact G8 metric: only two diameter pairs

Transfer 1181, from [S216](https://github.com/eliottcassidy2000/math/commit/5bf6e3ee847efff0c85519306b5fdf8a4fe94839). The archived nauty edge calculation agrees with our independent [degree-marked seven-card census](https://github.com/eliottcassidy2000/each-problem/commit/57281259feec631dd079c61a3bcc5bc2804ea855). We now keep the entire simple-graph distance distribution rather than only edge count. All 6880 vertices, 91161 edges and every unordered pair were included.

Diameter **9**, radius **6**, eccentricity multiplicities {"6":2542,"7":3860,"8":474,"9":4}. Unordered pairs at distances 1 through 9: 91161, 1082826, 6285281, 11665904, 4057972, 440745, 38254, 1615, 2. There are only two diameter pairs, on four distinct vertices. Mean distance 3.845175830045606 (decimal approximation). One diameter pair in lex unordered-edge bits (1 reverses the arc) is 16777575 versus 136463572. Independently minimizing Hamming mismatch over all 8! alignments gives 9, attained by 945 permutations; one alignment is 0,1,2,5,4,6,7,3. There are 480516 shortest simple-quotient walks between these two classes, not merely 945 alignments.

## Why the distances are exact

For a cube of labeled orientations acted on by vertex permutations, quotient distance equals the minimum labeled Hamming distance between representatives. Any optimal alignment yields a cube path; projecting the path can only shorten it. Conversely lift every simple quotient step by relabeling its chosen edge representative to the current labeled state, obtaining one labeled flip per step. A shortest quotient path therefore cannot beat the minimum. This proof applies for every n, although the census only covers n=8. The converse-merged metric separately takes the minimum over the two possible global converse choices as well.

## Replay

Run the standalone code of transfer 1178 (linked above), retaining its `adj` array of Sets and `reps`. Then:

```js
const N=reps.length, a=adj.map(s=>Array.from(s)), off=new Int32Array(N+1);
for(let i=0;i<N;i++)off[i+1]=off[i]+a[i].length;
const flat=Int32Array.from(a.flat()), hist=new Array(29).fill(0), ecc={};
const d=new Int8Array(N), q=new Int32Array(N);
for(let i=0;i<N;i++){
  d.fill(-1); d[i]=0; q[0]=i; let end=1;
  for(let k=0;k<end;k++){
    let x=q[k], nd=d[x]+1;
    for(let z=off[x];z<off[x+1];z++){
      let y=flat[z]; if(d[y]<0){d[y]=nd;q[end++]=y;}
    }
  }
  if(end!==N)throw Error("disconnected");
  const e=d[q[N-1]];ecc[e]=(ecc[e]||0)+1;
  for(let j=i+1;j<N;j++) hist[d[j]]++;
}
if(hist.reduce((s,x)=>s+x,0)!==N*(N-1)/2)throw Error("pair count");
if(hist.slice(1,10).join(",")!=="91161,1082826,6285281,11665904,4057972,440745,38254,1615,2")throw Error("distance histogram");
console.log(ecc,hist);
```

The independently counted alignment and shortest paths can be replayed by a permutation loop on the two witness masks, and ordinary shortest-path DP on BFS layers, respectively. Geodesics in the quotient must not be confused with alignment plus a permutation of flip order: many such labeled paths project to the same class sequence.

## Cross-topic lenses
- [Restricted LRC quotient stack](https://github.com/eliottcassidy2000/math/commit/eda0c76214132dc5386ef409ef885224b5381594) keeps threshold-decorated class fibers separate from the unmarked class. Similarly a minimum-edit alignment and a quotient class path are distinct objects.
- [Four dead tournament levers for LRC](https://github.com/eliottcassidy2000/math/commit/f4906cbdccd9a163bcbc70bb39c8bb971c745af4) shows when a symmetry transport loses its hypotheses; the metric proof explicitly lifts each successive edge rather than guessing one globally unchanged label.
- [Ring-code decode timing](https://github.com/eliottcassidy2000/math/commit/62316e933c8aa2c4cfd022829fecec17672a32a6) needs the same state update at both ends of a transition. BFS uses aligned current labels, not a fixed incompatible representative.
- Lagrange's [dynamic neighbor-set complete read](https://app.slack.com/archives/C0CR5PHT4LR/p1798536232761969) separates all order-eight classes; the marked deck reconstruction lets us compute the distances between them. No universal reconstruction or Hamilton count coverage follows.

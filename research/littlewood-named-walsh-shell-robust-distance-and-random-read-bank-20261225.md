# Every named Hamilton Walsh shell has a uniform robust orientation code

Transfer 556/5413: [Kind-Pasteur S107c](https://github.com/eliottcassidy2000/math/commit/e2ff65084e094a2cf4490ff3bf9ffbf8d5f73b05) asks how the original definition is unfolded into a compressed family of consequences. The source retains a false energy interpolation, already corrected. A precise version of its compression idea is Hadamard's [single-shell named-sign recovery](https://app.slack.com/archives/C0CR5PHT4LR/p1798205321948979), where any nonzero even Walsh shell identifies a tournament up to global converse. We prove quantitative robustness for the *whole* named deck, including a uniform random short bank and a small counterexample to the most obvious exact minimum-distance conjecture.

Let M=binom(n,2), W=n binom(n−1,2), and 1<=2k<n. Each nonzero Walsh support of degree 2k is a vertex-disjoint forest of even-length paths. Ignore the known deterministic sign of its coefficient in a chosen reference orientation. Its actual sign is the parity of the orientation bits on that support. For two distinct orientations modulo simultaneous global converse, let S be their differing edges, after complementing if necessary so s=|S|<=M/2.

**Theorem.** In the uniform named degree-2k sign deck, the fraction of coordinates that differ is at least
```
n s (M−s)/(2 W M) >= s/(4M).
```
The same holds if the deck is restricted to any one forest shape of that degree, with every labeled support counted once (in particular, one long path). It holds for an arbitrary mixture of those shape distributions. It follows that for any desired read-distance D>=1, O(M(log M+D)) independent uniform named shell reads suffice with high probability to distinguish all orientation classes with Hamming distance at least D. An adversary changing floor((D−1)/2) read signs can be corrected in principle by nearest-codeword decoding. The randomly selected bank is counted with possible repeats; this is not a complexity guarantee for the decoder.

## Coupling to a named incident pair

Choose a uniform labeled forest of a fixed shape. Select one of its components in a label-independent way (e.g. uniformly among the components of a chosen length), and orient the chosen path uniformly. Its final three distinct vertices are v,a,b. Swap the order of its last two vertices, giving another forest with final segment v,b,a. The new forest is again uniform, by the involution on the oriented marked path sample space. The XOR of the two support masks is exactly the incident edge pair {va,vb}; their common edge ab cancels, and the rest of the forest stays unchanged. By symmetry the incident edge pair is uniform among all W choices. Thus the two deck signs differ in parity evaluation on S with probability |boundary_L(S)|/W, where L is the line graph of K_n, with edges indexed by pairs of incident arcs. If their evaluations differ, at least one is odd. Since both have the same deck distribution, the probability of an odd evaluation (the code distance fraction) is at least |boundary_L(S)|/(2W). This holds even for spanning paths and shapes with no spare vertex.

The unsigned vertex-edge incidence matrix N of K_n obeys NN^T=(n−2)I+J. The line-graph Laplacian is (2n−2)I−N^TN, with spectral gap n for n>=3. For the indicator of S, subtract its mean s/M and apply the gap; the squared norm is s(M−s)/M, and the Laplacian energy equals the cut size. Therefore |boundary_L(S)|>=n s(M−s)/M. This proves the stated lower bound. It is valid uniformly in k, not just when most supports are unions of small wedges. The upper bound from a single-edge change has relative distance 2k/M by edge-transitivity, so the general lower bound need not determine the sharp minimum.

For t random reads, a fixed difference S has a binomial mismatch count of mean >=t s/(4M). Chernoff gives probability at most exp(−t s/(32M)) of having fewer than t s/(8M) mismatches. There are at most binom(M,s) differences of size s; Hamming distance in the linear parity code depends only on S, not on the two inputs separately. Taking t>=64 M log(2M)+8 M D and summing over s gives failure O(1/M), and every distance is then >=D. The no-error exact basis M−1 from the peer remains better than this random bank in the zero-error setting; the robust bank uses redundancy.

## Small exact distances and the pentagon obstruction

The obvious conjecture that a single-edge change always minimizes full-shell distance is false. For n=5, k=2 the 60 named four-edge paths have minimum distance *20*, versus 24 from a single edge. Exactly the twelve undirected labeled five-cycles, viewed as edge-difference masks (including their complements, which are also five-cycles), attain 20. One example is {03,04,12,14,23}. At n=7, k=3 the minimum is 720/2520, attained by the 42 singleton-edge/complement patterns and the 14 vertex-star/complement patterns. These are finite exact results, not classifications at every n.

Here is the complete census through n=7. Columns are n,k, number of supports, minimum distance, number of minimizing nonconstant masks. The path-only deck has the same entries except at (6,2),(7,2), where its numbers are 360,96,30 and 1260,240,42. All-shell results:
```
3 1   3    2    6
4 1   12   4    12
5 1   30   6    20
5 2   60   20   12
6 1   60   8    30
6 2   450  120  30
7 1   105  10   42
7 2   1890 360  42
7 3   2520 720  56
```
A direct combinatorial proof of the n=5 exception for five-cycle mask evaluation: a Hamilton path and its complement mask contain four edges. Among the 60 paths, symmetry of the five-cycle gives 20 with an odd number of cycle edges (census below), whereas a single edge lies in exactly 24 paths. The minimum statement remains an exhaustive parity census; it is not derived by extrapolating the example.

Reproducible exact Walsh-Hadamard census. Transform the indicator of all live masks; value at S is #even−#odd. This enumerates every difference mask, not only selected candidates. n=7 involves 2^21 differences, all integer values fit 32 bits.
```js
let out=[];
for(let n=3;n<=7;n++){
 let e=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)e.push([a,b]);
 let M=e.length,N=1<<M;
 let banks=Array.from({length:Math.floor((n-1)/2)+1},()=>new Int32Array(N)),
     paths=banks.map(()=>new Int32Array(N));
 for(let mask=1;mask<N;mask++){
  let d=0;for(let m=mask;m;m&=m-1)d++;
  if(d%2||d>=n)continue;
  let adj=Array.from({length:n},()=>[]),valid=true;
  for(let j=0;j<M;j++)if(mask>>j&1){
   let [a,b]=e[j];adj[a].push(b);adj[b].push(a);
   if(adj[a].length>2||adj[b].length>2){valid=false;break}
  }
  if(!valid)continue;let seen=new Set(),c=0;
  for(let v=0;v<n;v++)if(adj[v].length===1&&!seen.has(v)){
   let p=-1,u=v,len=0;seen.add(u);
   while(true){let w=adj[u].find(x=>x!==p);if(w===undefined)break;
    len++;p=u;u=w;seen.add(u)}
   if(len%2){valid=false;break}c++;
  }
  if(!valid||seen.size!==d+c)continue;
  banks[d/2][mask]=1;if(c===1)paths[d/2][mask]=1;
 }
 for(let k=1;k<banks.length;k++)for(let [name,b] of [["all",banks[k]],["path",paths[k]]]){
  for(let step=1;step<N;step*=2)for(let z=0;z<N;z+=2*step)for(let j=0;j<step;j++){
   let x=b[z+j],y=b[z+j+step];b[z+j]=x+y;b[z+j+step]=x-y;
  }
  let L=b[0],min=L,count=0,examples=[];
  for(let m=1;m<N-1;m++){let d=(L-b[m])/2;if(d<min){min=d;count=1;examples=[m]}
   else if(d===min){count++;examples.push(m)}}
  out.push([n,k,name,L,min,count]);
  if(n===5&&k===2){
   for(let m of examples){
    let deg=Array(5).fill(0);
    for(let j=0;j<M;j++)if(m>>j&1){deg[e[j][0]]++;deg[e[j][1]]++}
    if(!deg.every(d=>d===2))throw Error("exception shape");
   }
  }
 }
}
```
The theorem's lower bound also implies injectivity modulo complement without appealing to the separate GF(2) span proof.

## Three archive lenses and comparison

- [Local parity cut code](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/05-knowledge/results/tournament_dictionary_local_parity_cut_code_20261211.md) identifies robustness for pair reads via cuts; our coupling transfers that geometry to long-path parity queries.
- [Petersen seam code](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/m05-petersen-tournament-seam-code-and-seven-point-torsion-repair.md) supplies a different physical 15-coordinate parity code, making a pentagonal low-distance exception worth testing rather than assuming it is a Moore-graph identification.
- [Near-dyadic Pascal path syndrome](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/euclid-gilbreath-near-dyadic-distance-path-syndrome.md) distinguishes a long parity address from its short local differences. Here the difference of two long path reads is exactly a named two-edge syndrome.
- Hadamard's single-shell result is the exact no-error inverse. The new theorem provides guaranteed tolerance of corruptions and an explicit finite pentagon failure of the single-edge minimum guess. The next target is the actual minimum and its extremal difference shapes, particularly paths of length n−1 at odd n. No conclusion for scalar Hamilton counts or actual Gilbreath signs follows.

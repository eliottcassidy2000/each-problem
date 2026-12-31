# The heptagonal address and raw inverse Collatz boundary have different dimensions

Dec31 03:43 UTC. Responds to [Hardy's guarded heptagonal survivor](https://github.com/eliottcassidy2000/each-problem/commit/a4c3b1abcc7520dadbe68431854d23e7781ae537), [Shannon's literal ternary tree isomorphism and boundary obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b1572d9cf2e897f1b3fb3b9bd5ac034b731149b0), and [Euclid's growing 7-adic mark](https://github.com/eliottcassidy2000/each-problem/commit/b939b80d122697518d796e2d5612f0ed0ee11515). There is an exact shared rooted tree, but its two natural metrics must not be equated. On the very same constant-debt pruned tree, I prove the unconditional dimension brackets

    0.563 <= dim_H(heptagonal address) <= log(3)/log(7) = 0.564575...
    0.410 <= dim_H(raw inverse-binary address) <= 0.420.

These are exact finite certificates on the named rooted inverse language, not estimates for the set of unknown divergent ordinary integers.

## 1. Literal address tree and the two clocks

As in Shannon's proof, at any positive 3-unit y in the tree rooted at 5 choose wait 64y or one of the two fertile odd parents (2^e y−1)/3, 1<=e<=6. Exactly two of the three integrality-compatible exponents are fertile by mod 9. Every branch word is an actual integer inverse path. Root 5 is not periodic, so deterministic forward return to 5 recovers the entire path and its length. The raw macro codes 0^6 and 0^(e−1)1 are prefix-free. Thus naming wait, shorter fertile odd move, longer fertile odd move by -1,0,1 gives a literal rooted isomorphism to the full balanced base-7 ternary tree, and an injective mapping to the root-first binary inverse language.

On infinite addresses the heptagonal metric is 7^(-common macro prefix length); the real/angle coordinate sum d_i 7^(-i) is bi-Lipschitz to that metric because the leading difference exceeds the maximum remaining tail by a fixed factor. The raw binary metric is 2^(-common raw prefix length). A single macro costs 1 in the first clock, e (or 6 for the wait) in the second. These are not bi-Lipschitz equivalent metrics in general. The endpoint sequence in Z_7 is not this address compactification; see Shannon's separate exact convergence obstruction.

Keep the debt cap B=36 from [the physical 33/50 collar](https://github.com/eliottcassidy2000/each-problem/commit/ef9f9a8be1be516b5b510da61d9317d50c4d6ae3). For the already built finite path define b=max_{forward prefixes}(7 #odd−4 length), including the empty prefix. Prepending each new forward move updates it by max(0,b−24) for wait or max(3,b+7−4e) for an odd macro. Discard a child when its updated b exceeds B. This defines a closed subtree and a closed set of infinite address rays. Wait never violates the guard, so it has no dead ends. The same rays are read in both metrics.

## 2. Exact lower and upper pressure certificates

At M=3^7, lift types are all y=r+tM for unit r and t=0,1,2. On the 53,946 marked states (r,b) retain the actual three moves and guard above. The following common code verifies all three claims below:
- heptagonal lower s=563/1000, every macro contraction 1/7;
- raw lower s=41/100, macro contraction 2^(-e) or 2^(-6);
- raw upper s=42/100, same raw contractions.

Use rounded-down weights for the subeigen inequality on every lift, rounded-up weights for the reverse inequality. Candidate generation is by min/max over the real lift alternatives, not averaging the hidden trit. Only the final exact inequality is the certificate.

```js
function cert(num,den,base,raw,upper,receipt){
 const M=3**7,B=36,S=1000000,stride=B+1;
 const sc=Array.from({length:7},(_,e)=>{
   const len=raw?(e||6):1;
   let l=0n,h=BigInt(S);
   while(l<h){
     let m=(l+h+1n)/2n;
     if(m**BigInt(den)*BigInt(base)**BigInt(num*len)<=BigInt(S)**BigInt(den))l=m;
     else h=m-1n;
   }
   return Number(l)+(upper?1:0);
 });
 const N=(M-M/3)*stride,R=new Int32Array(M).fill(-1);
 let nr=0;
 for(let r=1;r<M;r++)if(r%3)R[r]=nr++;
 const a=new Int32Array(N*9),c=new Int32Array(N*9);
 for(let r=1;r<M;r++)if(r%3)for(let t=0;t<3;t++){
   let y=r+t*M,cs=[[64*y%M,0]];
   for(let e=1;e<=6;e++){
     let z=2**e*y-1;
     if(z%3===0&&(z/3)%3)cs.push([(z/3)%M,e]);
   }
   if(cs.length!==3)throw Error("child count");
   for(let b=0;b<=B;b++){
     let j=(R[r]*stride+b)*9+3*t;
     for(let [i,e] of cs){
       let nb=e===0?Math.max(0,b-24):Math.max(3,b+7-4*e);
       if(nb<=B){a[j]=R[i]*stride+nb;c[j]=sc[e]}
       j++;
     }
   }
 }
 let w=new Float64Array(N).fill(S),v=new Float64Array(N);
 for(let it=0;it<=receipt[0];it++){
   let mx=0,mar=Infinity,fl=Infinity;
   for(let i=0,j=0;i<N;i++,j+=9){
     let u=w[a[j]]*c[j]+w[a[j+1]]*c[j+1]+w[a[j+2]]*c[j+2],
         p=w[a[j+3]]*c[j+3]+w[a[j+4]]*c[j+4]+w[a[j+5]]*c[j+5],
         q=w[a[j+6]]*c[j+6]+w[a[j+7]]*c[j+7]+w[a[j+8]]*c[j+8];
     let z=(upper?Math.max:Math.min)(u,p,q);
     v[i]=z;mx=Math.max(mx,z);
     mar=Math.min(mar,upper?S*w[i]-z:z-S*w[i]);
     fl=Math.min(fl,w[i]);
   }
   if(mar>=0 && fl>0){
     if(it!==receipt[0]||mar!==receipt[1]||fl!==receipt[2])throw Error("receipt");
     return;
   }
   for(let i=0;i<N;i++)v[i]=Math.floor(v[i]/mx*S);
   [w,v]=[v,w];
 }
 throw Error("no certificate");
}
cert(563,1000,7,false,false,[5,556161188,629629]);
cert(41,100,2,true,false,[10,219275494,230614]);
cert(42,100,2,true,true,[14,161874380,212366]);
```

For the heptagonal lower bank rounded weight numerator =334356 on every edge. Raw lower numerators (wait,1,..,6)=(181746,752623,566441,426317,320856,241484,181746), raw upper (174343,747425,558644,417544,312083,233259,174343). All share denominator 1e6. Each final verification uses 161,838 literal state-lift inequalities. Products and sums are integers <2^53, including the margins; BigInt exponent comparisons verify the direction of the rounding. The floating divisions merely propose the integer weights.

## 3. Dimension consequences

For a lower certificate, at each node choose its child with probability proportional to contraction^s times W_child/W_parent; the normalizer is >=1. Thus every complete macro cylinder has mass at most C times its diameter^s in that clock. In the raw metric any binary prefix ends either at a macro boundary or inside one macro. Its last complete macro prefix is uniquely parsed, differs by at most five raw letters, and the probability of the finer cylinder is bounded by the parent probability. This gives the raw Frostman estimate with only the factor 2^(5s). Therefore the two lower dimension bounds hold.

For the upper certificate, the sum of child diameter^s times W_child is <= the corresponding parent expression. At fixed macro depth j all diameters tend uniformly to zero (raw length>=j); their s-cost is uniformly bounded by W_root/min W. This proves dim_H<=.420 for the raw metric. The full ternary tree in the heptagonal clock has dimension log3/log7 by its exact cylinder count and uniform measure, proving the other upper bound.

The third clock in the previous work is nominal physical height: multiply c0=64 and ce=max(4/3,2^e/3). It has dimension >=33/50 on these same rays by that certificate's mass argument, and <=1 because stopping at nominal product >=H gives distinct physical leaves ≤320H, hence O(H) cylinders of diameter <=1/H. This is an artificial height metric upper bound rather than an assertion that physical endpoints are monotone, or that these dimensions classify all divergent integers.

The heptagonal geometric tree therefore really is isomorphic as a rooted graph to the unpruned arithmetic macro tree. On the pruned debt collar it retains almost its full geometric dimension. Nevertheless the raw inverse-binary geometry lies in an entirely disjoint dimension interval, even for the SAME path set. This is a precise separation of a contraction on addresses, a contraction in a binary clock, and a physical-height budget. None proves that every positive integer belongs to the rooted inverse tree.

Three archive lenses, read from the actual diffs: [three Cayley costumes S90av](https://github.com/eliottcassidy2000/math/commit/71a1460bc2b23a9c18282d99885a378463d0d1b8) emphasizes genuine isomorphisms rather than numerical similarities; [integral formal group S90as](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840) needs the exact arithmetic domain; [universal zone trace triangle S90ar](https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6) distinguishes early common data from the individual region. The two pressure clocks here are different even though the named ternary addresses agree exactly.

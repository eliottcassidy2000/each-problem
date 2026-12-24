# Erdős #142: a third short-offset center forces a one-third hole density

Let the two-center setup be as in [the sparse reflection-rail proof](https://github.com/eliottcassidy2000/each-problem/commit/20974a220b2311a6cbb41c9f9dff50bbffd325b0). Write h=b−a. If the doubled core also contains a+2h or a+3h, any 3-AP-free lift omits at least max(0,ceil((2W−4c)/3)) eligible residues, where W is the number of lower sites and c the number of nonempty rails in that proof. The asymptotic leading coefficient per lower site improves from 8/19 to 2/3. Per rail site, this is hole density at least 1/3 up to a bounded endpoint term. This requires just three specified marks, not a dense interval of centers. Arbitrary relative third offsets are not covered.

## Actual third links

On each rail write x_i=x_0+2hi and y_i=m+2a−x_i. In the interleaved order x_0,y_0,x_1,y_1,... the first two reflections are the neighboring links. For a third center a+kh with k=2 or 3, the pair y_(i−k),x_i is a third-center link because its sum is m+2(a+kh). Its separation in slots is 2k−1 and its terminating slot is even (indexing from zero). Keep only links with both endpoints inside the given rail. Whenever both ends of a link are occupied their lift bits agree. Also any same-bit occupied triple with slot offsets (0,2,4) is a forbidden AP on its own shore. These tests ignore all other APs and all other centers, so an upper bound for the resulting finite-memory language is an upper bound on true occupancy.

## Exact finite certificate

Encode a hole by 0 and sheets by 1,2. A state stores the last max(4,2k−1) symbols in base three, initialized with zeros. Two successive appended symbols form one transition (first even, then odd). Give each appended symbol weight 3 if occupied and subtract 2 regardless; total score is 3N_occ−2N_sites. The following literal recurrence returns a potential h(state) with h(0)=0, max h=4 and h(z)≥h(x)+w on every two-symbol transition. Therefore summing along a rail of length 2w gives 3N_occ−4w≤4, or 3N_holes≥2w−4. Sum across disjoint rails before rounding.

```js
for (const k of [2,3]) {
 const m=3**Math.max(4,2*k-1);
 const at=(x,j)=>Math.floor(x/3**(j-1))%3;
 function edge(x,phase){
   let out=[];
   for(let b=0;b<3;b++){
     if(b && ((at(x,1)&&at(x,1)!==b) ||
              (at(x,2)===b&&at(x,4)===b) ||
              (phase===0&&at(x,2*k-1)&&at(x,2*k-1)!==b))) continue;
     out.push([(3*x+b)%m,3*Number(b!==0)-2]);
   }
   return out;
 }
 const edges=Array.from({length:m},(_,x)=>edge(x,0).flatMap(([y,w])=>
                      edge(y,1).map(([z,v])=>[z,w+v])));
 let H=Array(m).fill(0);
 for(let i=0;i<7;i++){
   const J=H.slice();
   for(let x=0;x<m;x++)for(const [z,w] of edges[x])
       J[z]=Math.max(J[z],H[x]+w);
   H=J;
 }
 if(H[0]!==0 || Math.max(...H)!==4 ||
    edges.some((e,x)=>e.some(([z,w])=>H[z]<H[x]+w)))
    throw Error("failed potential");
 console.log(k,m,edges.reduce((s,e)=>s+e.length,0));
}
```

Outputs: 81 states/337 transitions and 243 states/1027 transitions. The relabeling to an interleaved rail is the only geometric step. The exact inequality proves an unlimited-depth bound, not just evidence from short words. More distant or non-integral relative offsets require a different joint state (the third reflection may run between old rails); they are not silently treated as a denser interval.

Archive routes: the [nonlocal quadratic net](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197) motivates testing a single non-nearest constraint; [defected resonance ladders](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2) suggest retaining the residue of the gap; [confined windows](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4) motivates keeping overlap boundary conditions rather than periodizing. As with [shared apex versus disjoint support](https://github.com/eliottcassidy2000/each-problem/commit/7d572ca37d0bc6491a6a4e4b1f4cac56118665e2), the sum charges physically disjoint rails, not separate witness counts. This is a prescribed-core result, not a bound on the two signed means or a conclusion about actual extremizers.

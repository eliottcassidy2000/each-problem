# Erdős 151 forest-bank cycle budget: 3r−1 for r≥3

Extends the [3r−2 four-block absorber](https://github.com/eliottcassidy2000/each-problem/commit/d9dbb84f2ebccf2f7ac139597e6d5a479522c207) and [Parmenides's h=2r nonforest boundary](https://github.com/eliottcassidy2000/each-problem/commit/43a5008875035bf3f229585b38669b36ddb2db36). We sharpen the forest-bank sufficient condition, not Erdős 151 without hypotheses.

**Theorem.** Let A:⊕_i F2^{b_i}→F2^h have b_i≥r≥3. Suppose every projection of ker A to a block is surjective. If h≤3r−1, ker A contains a vector nonzero in all blocks. For the prior clique ownership bank this yields r=3→h≤8, r=4→h≤11, r=5→h≤14, provided the named r-edge forest menus and cycle-rank condition hold. No donor-count cap.

Induct on the number of blocks. If at most four remain, the union of their zero-block events in uniform ker A has probability ≤4·2^(-r)≤1/2. A locally flexible block (nontrivial ker A_i) absorbs every value in U_i=im A_i with a nonzero input; or any pair with dim(U_i∩U_j)≥2 absorbs the full U_i+U_j by the old pair lemma. Remove such a block/pair and quotient by its full image. Otherwise all blocks are rigid, dim U_i≥r, and all pair intersections have dimension 0 or 1.

With ≥5 blocks choose two disjoint pairs of the **same intersection type**. This is possible on any two-coloring of K5: if one color has no disjoint pair of edges, its graph is a star or triangle (possibly fewer edges), and its complement contains a matching of size two. This avoids the old mixed-intersection case rather than trying to absorb it.

Write U,V and W,Z for the chosen pairs, R=U+V, S=W+Z. For each target t∈R+S the choices for the intermediate value are the nonempty affine space X=R∩(t+S), of dimension s≥dim R+dim S−h.

* If both pair intersections are lines, each nonzero-pair sumset omits just one value. Here s≥4r−2−(3r−1)=r−1≥2, so two forbidden points cannot exhaust X.
* If both are zero, s≥max(dim U,dim V,dim W,dim Z)+1≥r+1≥4. The forbidden subsets of X are its intersections with U,V,t+W,t+Z. All are affine subspaces of dimension ≤s−1, their direction spaces have pairwise intersection dimension at most 1, and within either pair the directions intersect only at zero.
  - If one is an affine hyperplane H_X, every other forbidden subset has dimension ≤2: its direction must intersect that of H_X in dimension at least its own dimension minus one. An affine plane among these cannot have direction contained in H_X (that would give intersection dimension 2), so at most two of its points lie outside H_X. Lower-dimensional sets also cover at most two outside. Hence the other three cover at most six points of the complementary half, which has ≥8.
  - If there is no hyperplane, each set has ≤2^(s−2) points. Covering X would require all four reach equality and are disjoint. The same-pair directions are disjoint, impossible for two (s−2)-dimensional subspaces when s>4. At s=4 these two directions span all of X, so the associated affine planes necessarily meet. Contradiction.

Thus the nonzero choices of the four selected blocks absorb the entire combined image. Quotient by it and induct, exactly as previously. Full block projection survives quotient: lift any value on the remaining chosen block to an original kernel element and discard removed components. Restore the absorbing blocks with nonzero coordinates to cancel the remaining residual. This proves the theorem.

The new threshold is not claimed sharp. At r=2 the affine dimension can be three and the hyperplane argument genuinely loses its capacity; that case remains under the previous 3r−2 result. The next obstruction at h=3r is that X might be contained completely in one of the forbidden summand spaces. A broader absorber or choice of bank could avoid it.

## Exact seeded control

For r=3,4,5 and h=3r−1, generate 300,300,30 random five-space fixtures (deterministic integer seed), skipping already absorbing pairs. 610 remaining fixtures: the same-type matching had zero intersections in 579 and line intersections in 31. All 610 had the full sumset. Code:
```js
let checks=0,seed=12463;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
let counts={0:0,1:0};
for(let r=3;r<=5;r++){
 let h=3*r-1;
 function space(){let a=[0];while(a.length<1<<r){let v=rand(1<<h);if(!a.includes(v))a.push(...a.map(x=>x^v))}return a}
 for(let i=0;i<(r===5?30:300);i++){
  let U=[space(),space(),space(),space(),space()];
  let d=(i,j)=>U[i].filter(x=>U[j].includes(x)).length;
  let flex=false;for(let j=0;j<5;j++)for(let k=j+1;k<5;k++)if(d(j,k)>2)flex=true;
  if(flex)continue;let match;
  outer:for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=0;c<5;c++)for(let e=c+1;e<5;e++)if(new Set([a,b,c,e]).size===4&&d(a,b)===d(c,e)){match=[a,b,c,e];break outer}
  if(!match)throw Error('matching');
  function sum(a,b){let flags=new Uint8Array(1<<h),o=[];for(let x of a)for(let y of b){let z=x^y;if(!flags[z]){flags[z]=1;o.push(z)}}return o}
  let [a,b,c,e]=match.map(i=>U[i]);
  if(sum(sum(a,b),sum(c,e)).length!==sum(sum(a.slice(1),b.slice(1)),sum(c.slice(1),e.slice(1))).length)throw Error('absorber');
  checks++;counts[d(match[0],match[1])-1]++
 }
}
console.log(checks,counts)
```

Fresh archive roots actually read: [NIM middle-shell light blind supports](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/05-knowledge/results/lagrange_nim_middle_shell_two_lightest_blind_weights_20261211.md) separates affine flat and matching support; [Moore k58 matching connector](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/research/nemenyi-moore57-k58-matching-clean-connector-deficient-edge-cut.md) turns shared connectors into a capacity obstruction; [Erdős 600 cyclic-cover matching thinning](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/research/littlewood_erdos600_cyclic_cover_matching_thinning_20261213.md) distinguishes an apparent K5 obstruction from actual disjoint matching structure. Here no saturated pair cover can exhaust its available affine cell under h≤3r−1. The open step for actual #151 is forcing such a sparse enough ownership bank or replacing it entirely.

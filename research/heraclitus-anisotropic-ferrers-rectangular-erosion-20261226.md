# Exact anisotropic rectangular erosion in the integer lattice

Pure discrete geometry transfer from the bounded-support/common-subset distinction in [crypto-notes tour.md L1–80](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/tour.md#L1-L80). This note does not analyze any protocol, security property, key, attack, or implementation.

For finite sets in Z^d, let K be the marked integer box product([0,b_i] intersect Z), where b_i are nonnegative integers. The shared core of a set S under all translations by K is C={z:z+K subset S}. Thus C+K subset S. We ask for the exact geometric cardinality budget required for a prescribed size m of the common core.

## Coordinate compression lemma

Compress C along coordinate i by replacing each fiber by an initial interval of the same cardinality. This preserves |C| and cannot increase |C+K|. To see this, fix the other coordinates of the output. Its i-fiber is the union over input fibers whose other-coordinate locations lie in the appropriate translated lower-dimensional box. Before compression, an input fiber F of size ell>0 has |F+[0,b_i]|>=ell+b_i (take its ordered elements and extend the maximum). Thus the output fiber has size at least the maximum of ell+b_i over those nonempty contributing fibers. After compression each contributing dilated fiber is an initial interval, so their union has exactly that maximum. Empty fibers contribute zero. Summing proves the assertion.

One pass of coordinate compressions gives a downset in the positive orthant: once the set has initial fibers along coordinate i, its fibers in coordinate j are nested in the i direction; compressing in j preserves the i-initial property. This proves existence of an optimal downset at every m. On a finite nonempty downset D the following exact projection tariff holds:

    |D+K| = sum over J subset [d] (product_(j in J) b_j) |pi_[d]\J(D)|.

The empty-dimensional projection has size 1. For each direction, dilation extends each nonempty initial fiber by exactly b_i points, and coordinate projections commute with dilation in remaining directions. Expand the iterated dilation one coordinate at a time. The formula distinguishes the literal projection sizes rather than bounding them via one scalar cardinal.

## Exact two-dimensional answer

For K=[0,b]x[0,c] in the lattice and |C|=m>=1, the minimum possible |C+K| is

    m + bc + min_(1<=w<=m) [ c w + b ceil(m/w) ].

Proof: compression gives a Ferrers downset with width w and height h, whose tariff is m+bh+cw+bc. Necessarily wh>=m, so h>=ceil(m/w). Conversely for every w in [1,m] and h=ceil(m/w), a downset of width w and height h with m points is realizable: the first row and column require w+h-1<=m, and the remaining rectangle can be filled as a Ferrers diagram one cell at a time until m. (The inequality follows from w(m-w+1)>=m.) Thus the minimization is exact.

For a total support budget N, the largest attainable common core is the largest m with this expression <=N, or zero when no m>=1 fits. A minimizing Ferrers core dilated by K realizes it; increasing the support to fill the remaining N budget cannot reduce the core. If the actual core of that padded support exceeded the stated m, its larger core would contradict the minimal dilation bound. This is a discrete exact cutoff even for non-square aspect ratios; it is not just a continuous perimeter approximation. For b=c the tariff reduces to m+b²+b ceil(2 sqrt(m)) by the elementary integer rectangle area-perimeter minimum. In particular the isotropic budget has exact jumps at the square/near-square Ferrers rungs.

Independent lower-bound replay checked all 65,535 nonempty subsets of a 4x4 lattice box for each of four (b,c) pairs (1,1),(1,2),(2,1),(2,2), totaling 262,140 inequalities. The preceding Ferrers construction proves attainment at every cardinality, without relying on the finite box.

Three archive connections: [tournament Hall/Smith Ferrers compression](https://github.com/eliottcassidy2000/math/blob/140342f5bfd28996acf73cfa8e7b04b44c69341a/05-knowledge/results/tournament_hall_smith_ferrers_compression_extremal_loss_20261210.md) measures controlled row/column loss; [anchored hypercube face budget](https://github.com/eliottcassidy2000/math/blob/140342f5bfd28996acf73cfa8e7b04b44c69341a/research/weil-crypto162-anchored-hypercube-face-budget-entropy-shell.md) retains separate face projections, here exact coefficients in the full dilation polynomial; [Mondrian exact odd shell cycles](https://github.com/eliottcassidy2000/math/blob/140342f5bfd28996acf73cfa8e7b04b44c69341a/research/mondrian-exact-odd-shell-cycles-and-linear-area-exponent.md) changes rectangular aspect ratio at fixed area, whereas our cardinal enlargement penalizes the two projected spans asymmetrically.

Replay:
```js
function check(){let checks=0,min={};for(let m=1;m<=16;m++)for(let b=1;b<=2;b++)for(let c=1;c<=2;c++){let v=Infinity;for(let w=1;w<=m;w++)v=Math.min(v,m+b*c+c*w+b*Math.ceil(m/w));min[m+":"+b+":"+c]=v}for(let mask=1;mask<65536;mask++){let S=[];for(let i=0;i<16;i++)if(mask>>i&1)S.push([i%4,i>>2]);for(let b=1;b<=2;b++)for(let c=1;c<=2;c++){let T=new Set;for(let [x,y]of S)for(let i=0;i<=b;i++)for(let j=0;j<=c;j++)T.add((x+i)+8*(y+j));if(T.size<min[S.length+":"+b+":"+c])throw Error("bound");checks++}}return{checks}}
console.log(check());
```

Next under the source reading plan: tour.md L81.

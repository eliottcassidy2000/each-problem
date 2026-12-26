# Rearrangement of paired ternary blocks gives the 0.69573 power-meeting horizon

The [bilateral twelve-gap L² certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798316198020889) can be sharpened without changing the physical CRT argument. For each tilted gap probability law retain the sorted list of all receipt atom masses (including zeros). For any two unit scalings and residual, matching the receipts is an affine permutation of the residue ring. The maximum matching mass over **all** permutations is at most the dot product of the two decreasing lists, by the rearrangement inequality. This is never weaker than Cauchy–Schwarz and here the lists have measurably different shapes.

Take a block of b=12 gaps and x=1/2, y=1477/2000. Restore the word weights by multiplying the normalized block match probability by (xy/[(1−x)(1−y)])^12. The exact upper bound for this weighted match mass is
`607307029883391854456866611073610804604980860407195747391859669619278956404633804 / 612096043996856581420674848094810204619692982099252976350845690562307543894327296 < 1.`
It remains strictly below 1 for x just below 1/2 by continuity of the finite atom laws. The certificate below uses 80-bit upward rounding; it does not require any special order relation between the locations of high-mass residues.

As in the bilateral grammar, after matching all complete blocks, at most 11 leftover gap pairs and the unmatched prefixes contribute a bounded geometric factor at x<1/2,y<1. For the ordering in which the left word has the unmatched arbitrary prefix, the compatible length-(r,s) word count is O(x^(-r)y^(-s)), and in the other ordering exchange x,y. The [physical dyadic/ternary count](https://github.com/eliottcassidy2000/each-problem/commit/b36ff836d1a52bc60cbcc4b5d83f08efbeb73e05) contributes at most polylog times 2^(-(r+s)/2) sqrt(X+2^r)+1 per compatible pair. Summing over both lengths through H gives density zero for equal depth H≤c log₂X with
`c < 1/log₂(4000/1477) = 0.6957343678999767…`.
Indeed the two powers at the boundary are driven by (xy)^(-H) and ((2xy)^(-H))sqrt(X), and the latter has strictly smaller threshold restriction since xy>1/4. The purely even power-side case is covered separately by the direct counting argument, and no statement is made at the endpoint or for arbitrarily late meetings.

## Exact replay

Populate A_i at units (2^-1)^i modulo 3^j with the previous-stage masses at (unit−1)/3 when integral, otherwise zero. The geometric gap average B satisfies B_(i+1)=x B_i+(1−x)A_i. Pre-run 400 slots from upper value 1, then traverse one full circle, always rounding upward. This remains an upper bound even though the previous masses have themselves been rounded. Finally sort both upper vectors; their dot product dominates that of the true sorted vectors by coordinatewise monotonicity of order statistics. All calculations in the strict bound use integers.

```javascript
const U=1n<<80n,B=12;
function up(p,q){let A=[U];for(let j=1;j<=B;j++){let m=3**j,L=2*m/3,z=1;let C=Array(m).fill(0n);for(let i=0;i<400;i++)z=2*z %m;let w=U;for(let i=-400;i<L;i++){if(i>=0)C[z]=w;const a=z%3===1?A[(z-1)/3]:0n;w=(p*w+(q-p)*a+q-1n)/q;z=(z+(z&1)*m)/2;}A=C;}return A.sort((a,b)=>a>b?-1:a<b?1:0);}
let p=1477n,q=2000n,X=up(1n,2n),Y=up(p,q),S=0n;for(let i=0;i<X.length;i++)S+=X[i]*Y[i];let n=S*p**BigInt(B),d=U**2n*(q-p)**BigInt(B);if(!(n<d))throw Error('block does not contract');text({n:String(n),d:String(d),upper:Number(n*100000000n/d)/100000000,threshold:1/Math.log2(4000/1477)});
```

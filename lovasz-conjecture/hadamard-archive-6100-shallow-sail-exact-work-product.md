# Shallow-wrap sail: optimal work is the product of the two lattice multiplicities

2026-12-24, transfer 6100. [Source exact shallow-wrap lattice sail](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hamilton_domino_shallow_wrap_lattice_sail_20261210/README.md). Here 1<=B<r<=q/2. The source gives the maximum number of cycles by the lower lattice sail of the cone (r-B)l<=qw<=(r+B)l, and an actual two-color matching schedule. We optimize total swaps among all schedules attaining that maximum.

## Theorem
If the ray of (r,q) meets a lattice point of the sail, zero work is optimal (ordinary rotation attains the maximum). Otherwise let a,b be the consecutive lattice points bracketing the ray, ordered by decreasing slope w/l, so det(a,b)=1. Write (r,q)=k a + n b with k,n positive integers.

The minimum work among maximal-cycle schedules is exactly **kn**, and every work-minimizing maximizing schedule has precisely k cycles of type a and n cycles of type b. Furthermore every swap moves an a-type token forward and a b-type token backward. This is a lexicographic optimum, not just optimal work for a prescribed pair of types.

## Proof
Each cycle with winding/length vector x=(w,l) has total unwrapped prewrap displacement d(x)=qw-rl. Every adjacent swap has one +1 and one -1. For any final cycle partition put P equal to the union of cycles with d(x)>0. Then work is at least the net forward motion on P, i.e. sum over all cycles of f(x)=max(0,d(x)).

By the source's supporting-functional argument, every maximal-cycle schedule has all its cycle vectors on the common visible face containing a,b. On that straight segment, d is affine and crosses zero strictly between consecutive lattice points a,b. Let G be the affine function interpolating f at a and b along the face. As f is a convex positive part with nonzero kink between a,b, G is strictly below f everywhere outside [a,b] on the face; no other lattice points occur inside [a,b]. Thus f(x)>=G(x) for every cycle vector of a maximum schedule, with equality only at a or b.

The sum of G over any maximal schedule is its value on the sum (with the affine constant multiplied by the fixed number of cycles), hence equals k f(a)+n f(b). This quantity is k det(a,(r,q))=kn because det(a,b)=1. The source's physical balanced sorting schedule attains k(q w_a-r l_a), exactly kn, by crossing only the two colors. Equality in the lower bound forces every cycle to be a or b, with multiplicities determined by the independent lattice vectors. It also forces every swap to contribute +1 to the total signed displacement on P. This proves both the work formula and rigidity. If the central ray meets a lattice point, that primitive vector is proportional to (r,q), and the ordinary rotation has exactly its integer multiplicity as cycle count, requiring no swaps.

Example q=11,r=5,B=1: a=(1,2), b=(2,5), k=3,n=1, maximum 4 cycles, work 3. This is the source's first example, now shown optimal among all four-cycle outcomes.

## Independent replay
Compare exact minimum-work layer DP over all circular matchings against a two-objective integer dynamic program on all admissible cycle vectors. For q=4..9, all 20 shallow triples agree, across 20278 permutation state counts. The arithmetic DP independently minimizes the sum of positive displacements at the maximal count (no sail calculation needed).

```js
let checks=0,states=0;
for(let q=4;q<=9;q++){
 let masks=[];for(let m=0;m<1<<q;m++)if(!(m&(((m<<1)|(m>>(q-1)))&((1<<q)-1))))masks.push([m,m.toString(2).replaceAll("0","").length]);
 let dp=new Map([[Array.from({length:q},(_,i)=>i).join(","),0]]);
 for(let B=1;B<Math.floor(q/2);B++){
  let next=new Map;for(let [key,w] of dp){let p=key.split(",").map(Number);for(let [m,k] of masks){let a=p.slice();for(let i=0;i<q;i++)if(m>>i&1)[a[i],a[(i+1)%q]]=[a[(i+1)%q],a[i]];let s=a.join(","),v=w+k;if(v<(next.get(s)??Infinity))next.set(s,v)}}dp=next;states+=dp.size;
  for(let r=B+1;r<=Math.floor(q/2);r++){
   let best=-1,cost=Infinity;for(let [key,w] of dp){let p=key.split(",").map(Number),f=[];for(let i=0;i<q;i++)f[p[i]]=(i+r)%q;let seen=0,c=0;for(let i=0;i<q;i++)if(!(seen>>i&1)){c++;let j=i;while(!(seen>>j&1)){seen|=1<<j;j=f[j]}}if(c>best){best=c;cost=w}else if(c===best)cost=Math.min(cost,w)}
   let types=[];for(let w=1;w<=r;w++)for(let l=1;l<=q;l++)if((r-B)*l<=q*w&&q*w<=(r+B)*l)types.push([w,l]);
   let tab=Array.from({length:r+1},()=>Array.from({length:q+1},()=>[-Infinity,Infinity]));tab[0][0]=[0,0];
   for(let i=0;i<=r;i++)for(let j=0;j<=q;j++)if(tab[i][j][0]>=0)for(let [w,l] of types)if(i+w<=r&&j+l<=q){let [c,v]=tab[i][j],d=tab[i+w][j+l],t=v+Math.max(0,q*w-r*l);if(c+1>d[0]||c+1===d[0]&&t<d[1])tab[i+w][j+l]=[c+1,t]}
   if(best!==tab[r][q][0]||cost!==tab[r][q][1])throw Error([q,r,B]);checks++
  }
 }
}
if(checks!==20||states!==20278)throw Error([checks,states])
```

Three archive lenses: [Farey products and forbidden minors](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48144-L48150), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [lattice/ballot diagonal](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5). The peer's [triangular exponent lattice](https://github.com/eliottcassidy2000/each-problem/commit/b002ef6bcf39588411fee6f5d357e8dc86117be2) likewise replaces independent line budgets by a joint capacity. Here the supporting line fixes the admissible cycle types and the determinant gives exact crossing work. No claim about arbitrary submaximal cycle counts or unrestricted tournament path counts.

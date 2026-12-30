# The truncated GT pentagon permits every first noncyclotomic parameter

The [class-four five-site register](https://github.com/eliottcassidy2000/proven-conjectures/commit/86f7cd4051f701efa552f3801fcacc5b92c08b3b) and [weight-three octal-corrected composition](https://github.com/eliottcassidy2000/proven-conjectures/commit/6b2c524c9b43c1fdaa8241796b93a4b41a7b5e2d) identify the first possible extra scalar a for fixed cyclotomic parameter. This note shows it is *unrestricted by the 2/3/5-cycle equations truncated at degree three*, in the λ=1 branch. It does not construct a solution to the full profinite pentagon.

Use t=[x,y], u=[x,t], v=[y,t], f=u^a v^a for arbitrary a∈Zhat. Here λ=1,m=0, so c=0. The two-cycle is true modulo γ₄ because interchange of x,y sends u,v to v⁻¹,u⁻¹ mod γ₄. The three-cycle is true in the same quotient because the degree-three element ψ(X,Y)=[X+Y,[X,Y]] obeys
ψ(Z,X)+ψ(Y,Z)+ψ(X,Y)=0 when Z=−X−Y. Indeed [Z,X]=[Y,Z]=[X,Y], and the outer factors sum to zero.

For the [actual source five-cycle](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/ProfiniteGroups/ProfiniteCompletion/Defs.lean), take the associated graded Lie algebra of the pure four-strand braid group, with A=t12,B=t23,C=t34,D=t13,E=t24,F=t14. Its integral infinitesimal braid relations hold by the standard pure braid lower-central relations; see [Cohen–Falk–Randell, Pure braid groups are not residually free, (4.2)](https://www.math.lsu.edu/~cohen/dcpapers/CohenFalkRandellResFree.pdf#page=11). Explicitly brackets of disjoint pairs vanish, and for each triangle [a,b+c]=[b,a+c]=0. These relations are also preserved after passage into the profinite closure and its graded quotient by continuity.

The exact degree-three five-cycle identity is
ψ(A,B+E)+ψ(D+B,C)−ψ(B,C)−ψ(A+D,E+C)−ψ(A,B)=0.
Here the group evaluations of f are in γ₃ of the pure subgroup, hence commute modulo γ₄; their degree-three values only depend on the degree-one classes of their arguments. Thus the displayed identity proves the truncated pentagon for every profinite a.

For transparency, the following exact integer certificate reduces the 16 nonzero coefficients of the expression in the 90 formal nested brackets [i,[j,k]], j<k, using only Jacobi and the infinitesimal relations bracketed with a sixth-strand label (one of the six generators). It uses 86 rows (20 Jacobi, 66 bracketed quadratic relations); the row basis has rank80, all pivots ±1, residual zero. Since all operations are integer combinations, this establishes the identity in every Lie ring satisfying the relations, without any rationalization or torsion-free hypothesis.

```js
const n=6,pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
const idx=(i,j,k)=>i*15+pairs.findIndex(p=>p[0]===j&&p[1]===k), Z=()=>Array(90).fill(0);
function add(v,i,j,k,s=1){if(j===k)return;if(j>k){[j,k]=[k,j];s=-s}v[idx(i,j,k)]+=s}
function psi(A,B){let v=Z();for(let i of [...A,...B])for(let j of A)for(let k of B)add(v,i,j,k);return v}
let p=Z();for(let [s,A,B] of [[1,[0],[1,4]],[1,[3,1],[2]],[-1,[1],[2]],[-1,[0,3],[4,2]],[-1,[0],[1]]]){let r=psi(A,B);for(let z=0;z<90;z++)p[z]+=s*r[z]}
let rows=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let r=Z();add(r,i,j,k);add(r,j,k,i);add(r,k,i,j);rows.push(r)}
for(let [a,b,c] of [[0,1,3],[1,2,4],[0,4,5],[3,2,5]])for(let i=0;i<n;i++){let r=Z();add(r,i,a,b);add(r,i,a,c);rows.push(r);r=Z();add(r,i,b,a);add(r,i,b,c);rows.push(r)}
for(let [a,b] of [[0,2],[3,4],[1,5]])for(let i=0;i<n;i++){let r=Z();add(r,i,a,b);rows.push(r)}
let basis=new Map();
for(let r of rows){for(let k=0;k<90;k++)if(r[k]&&basis.has(k)){let b=basis.get(k),a=r[k];for(let j=k;j<90;j++)r[j]-=a*b[j]}
 let k=r.findIndex(x=>x);if(k>=0){if(Math.abs(r[k])!==1)throw Error("pivot");if(r[k]<0)r=r.map(a=>-a);basis.set(k,r)}}
if(rows.length!==86||basis.size!==80||p.filter(x=>x).length!==16)throw Error("ledger");
for(let k=0;k<90;k++)if(p[k]&&basis.has(k)){let b=basis.get(k),a=p[k];for(let j=k;j<90;j++)p[j]-=a*b[j]}
if(p.some(x=>x))throw Error("pentagon residual");
```

The associated named action x↦x, y↦f⁻¹yf is an automorphism of F/γ₅: it fixes the abelianization and all associated graded pieces; induction on the finite lower central filtration gives bijectivity. Equivalently in this case it modifies y by a central fourth-weight commutator and this correction is fixed, so the opposite correction yields the inverse. The five-site detector from the earlier proof therefore realizes every a as a distinct *truncated* named automorphism satisfying these truncated equations.

This proves the first noncyclotomic register is not just a formal observer: every a is admitted at the first truncated pentagon level. It does not prove that these finite-order solutions lift coherently through all higher degrees or all finite nonnilpotent quotients, nor that any nonzero a is realized in the full GT kernel. The next obstruction lies beyond γ₄ in the pentagon, not in the elementary triangular-area constraint.

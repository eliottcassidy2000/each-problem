# Sharp all-direction run-count maximum of the seven-slack simplex

[THM-1245, Kind-Pasteur S128c84](https://github.com/eliottcassidy2000/math/commit/21c03330c63f1f4e0090a41336eb71d0fa777136) explicitly credits Codex THM-1203 with the already proved 2/21 sojourn ceiling, and gives a sampled period law for (1,D-1,D). The [previous projection-lattice proof](https://github.com/eliottcassidy2000/each-problem/commit/e461dab362e161e3a8f879b458c077b022359d21) closed the stronger all-order run-count inequality D>=3P and proved the exact additive-family floor law. Here we sharpen that result to the **global maximum run count at each D**, including the first nonadditive ties. This is not a claim of priority for the sojourn ceiling, nor a solution of the separate eroded-start passage.

For 0<a<b<D primitive, P is the number of mirror pairs of positive-length runs in B. Write D=14k+r. For D>=3 the maximum over all a,b is attained in the additive family a+b=D. Explicitly the maximum is:
```
3k       r=0,1,2
3k+1     r=3,4,5,6,8
3k+2     r=7,9,10,11,12,13
```
except D=4 gives zero (and D<3 is excluded). This follows from the previous additive formula and the global exclusion proved below. For D=5,7,9 it agrees as written. There is consequently an **exact global minimum D** for P>=1: for P=3k,3k+1,3k+2 the threshold is 14k,14k+3,14k+7 respectively; the first two are D=3,7. Nonadditive positive-maximizer ties occur only at D=6 and 8, in the six explicitly listed directions. At D4 the maximum is zero.

## Exclusion of nonadditive directions for D>=135

Use the same projected lattice Lambda, shortest vector length lambda, six projected polygons, total projected area <4/49, diameter <=sqrt(2)/7 from the previous proof. That proof gives
```
#runs <= 4D/49 + (6sqrt(2)/7)(1/lambda+D lambda)+6
lambda <= 11/(10sqrt(D)).
```
A known additive direction at D has at least 3D/7−11/7 runs (read the exact additive maximum table). Split according to lambda.

If lambda>=5/D, convexity puts the max of 1/lambda+Dlambda at the endpoints of [5/D,11/(10sqrt(D))], so it is at most max(D/5+5,(21/10)sqrt(D)). With sqrt(2)<10/7 the first bound is 16D/49+594/49, strictly below 3D/7−11/7 when D>=135 (5D>671). For the second branch use sqrt(D)<=D/11, obtaining 170D/539+6, also strictly below 3D/7−11/7 at and above135.

If lambda<5/D, a shortest vector is (u,v)/D for integers with u²+v²<25. Its perpendicular lattice-line spacing is 1/sqrt(u²+v²)>=1/sqrt(20)>sqrt(2)/7 (20 is the largest possible integer sum of two squares <25). Each projected polygon thus meets at most one parallel lattice line. For m=max(|u|,|v|)>=3, at most D/(7m)+1 points per polygon, giving #runs<=2D/7+6, strictly below the additive lower bound at D>=135. For m=1, the previous proof shows the direction is additive. It remains m=2, a finite list of actual short-vector *types*, not a search on large D.

## The m=2 lattice-line registry

Normalize u>0 or u=0,v>0. Since the shortest vector is primitive in Lambda, (u,v)=D times that vector; the integer functional uY−vX on Lambda has image Z (extend the shortest vector to a basis of determinant1/D). Put alpha=a/D,beta=b/D and L=u beta−v alpha, which is an integer because (alpha,beta) belongs to Lambda. The image of a projected simplex is the interval of the functional −v x+u y−L z on its original vertices. Its endpoints are multiples of1/7. A projected polygon can meet a lattice line only if this range contains an integer.

For 0<alpha<beta<1, L lies strictly between min(0,u,u−v) and max(0,u,u−v). Evaluate the four vertices for each ordering. Here is the complete m=2 registry; the third column is the number of six polygons whose closed image interval contains an integer:
```json
[
  {
    "u": 0,
    "v": 2,
    "L": -1,
    "polygons": 2
  },
  {
    "u": 1,
    "v": -2,
    "L": 1,
    "polygons": 2
  },
  {
    "u": 1,
    "v": -2,
    "L": 2,
    "polygons": 2
  },
  {
    "u": 1,
    "v": 2,
    "L": 0,
    "polygons": 2
  },
  {
    "u": 2,
    "v": -2,
    "L": 1,
    "polygons": 4
  },
  {
    "u": 2,
    "v": -2,
    "L": 2,
    "polygons": 6
  },
  {
    "u": 2,
    "v": -2,
    "L": 3,
    "polygons": 4
  },
  {
    "u": 2,
    "v": -1,
    "L": 1,
    "polygons": 2
  },
  {
    "u": 2,
    "v": -1,
    "L": 2,
    "polygons": 2
  },
  {
    "u": 2,
    "v": 0,
    "L": 1,
    "polygons": 2
  },
  {
    "u": 2,
    "v": 1,
    "L": 1,
    "polygons": 2
  },
  {
    "u": 2,
    "v": 2,
    "L": 1,
    "polygons": 2
  }
]
```
The only six-polygon type is (2,−2,2), which means alpha+beta=1 and is additive. All other types meet at most four polygons, giving #runs<=4(D/14+1)=2D/7+4, strictly below the additive lower bound. This completes the large-D exclusion with no arithmetic cutoff on offsets.

## Remaining exact bounded census

For D<=134, count one member of each mirror pair of projected tetrahedra using strict convex-hull tests on the integer grid scaled by7D. The vertices of the projected polygon have exact integer coordinates D*g_x−a*g_z, D*g_y−b*g_z using g coordinates from (1,3,5),(2,3,5),(2,4,5),(2,4,6). The D sample residues are (7ak mod7D,7bk mod7D). Translate each by the unique grid period to the small polygon rectangle. An interior projected point corresponds to a positive-length interval in the tetrahedron. A boundary point cannot produce a positive run: the direction is not parallel to any simplex facet since all speeds are positive and distinct. Conversely every interior point of the projection has an interior preimage. This is exact, including endpoint exclusion, not a mesh sample of a continuous interval.

Census results: 328954 primitive triples, 326206 nonadditive. Zero violations of the additive maximum. Positive nonadditive ties only:
```json
[[1,3,6,1],[3,5,6,1],[1,4,8,1],[2,5,8,1],[3,6,8,1],[4,7,8,1]]
```
The tuple is (a,b,D,P). At D4 the maximum is zero. The same projected method agrees with the earlier additive formula for every additive direction in the finite panel.

Replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const P=(a,b)=>Math.ceil((4*b-6*a)/14)-Math.floor((3*b-7*a)/14)-1+
 Math.ceil((4*b-2*a)/7)-Math.floor((3*b-2*a)/7)-1;
const perm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const pr=perm.filter(p=>p.join("")<[2-p[0],2-p[1],2-p[2]].join(""));
const vs=[[1,3,5],[2,3,5],[2,4,5],[2,4,6]];
const cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
function hull(points){points.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let l=[],u=[];for(let p of points){while(l.length>1&&cross(l.at(-2),l.at(-1),p)<=0)l.pop();l.push(p)}for(let p of points.slice().reverse()){while(u.length>1&&cross(u.at(-2),u.at(-1),p)<=0)u.pop();u.push(p)}return l.slice(0,-1).concat(u.slice(0,-1))}
function solve(a,b,D){let polys=pr.map(p=>{let h=hull(vs.map(v=>[D*v[p[0]]-a*v[p[2]],D*v[p[1]]-b*v[p[2]]]));let xmin=Math.min(...h.map(x=>x[0])),xmax=Math.max(...h.map(x=>x[0])),ymin=Math.min(...h.map(x=>x[1])),ymax=Math.max(...h.map(x=>x[1]));let lines=h.map((u,i)=>{let v=h[(i+1)%h.length];return [u[1]-v[1],v[0]-u[0],(v[1]-u[1])*u[0]-(v[0]-u[0])*u[1]]});return {xmin,xmax,ymin,ymax,lines}});
 let Q=7*D,x=0,y=0,count=0;
 for(let k=0;k<D;k++){
  for(let p of polys){let X=x,Y=y;if(X-Q>=p.xmin)X-=Q;else if(X<p.xmin)X+=Q;if(X<=p.xmin||X>=p.xmax)continue;if(Y-Q>=p.ymin)Y-=Q;else if(Y<p.ymin)Y+=Q;if(Y<=p.ymin||Y>=p.ymax)continue;let ok=true;for(let l of p.lines)if(l[0]*X+l[1]*Y+l[2]<=0){ok=false;break}if(ok)count++}
  x+=7*a;if(x>=Q)x-=Q;y+=7*b;if(y>=Q)y-=Q;}
 return count;}
let checked=0,nonadd=0,ties=[];
for(let D=3;D<=134;D++){let apMax=0;for(let a=1;2*a<D;a++)if(gcd(a,D)===1)apMax=Math.max(apMax,P(a,D-a));
 for(let a=1;a<D;a++)for(let b=a+1;b<D;b++){if(gcd(gcd(a,b),D)!==1)continue;let p=solve(a,b,D);checked++;if(a+b===D&&p!==P(a,b))throw Error("add mismatch");
 if(a+b!==D){nonadd++;if(p>apMax)throw Error("nonadditive exceeds");if(p===apMax&&p>0)ties.push([a,b,D,p]);}}}
console.log({checked,nonadd,ties})
```

Thus the exact minimal-D ladder has been established over **all** primitive positive directions, not just the witness family. The global asymptotic maximal P/D is 3/14. In the additive family the previous floor law also restricts every maximizing a to a<=14, a fixed-size named bank (with the actual gcd condition). The codex sojourn theorem has priority; this sharper run-count maximum is an independent stronger structural statistic. It still does not close uniform r=5 finite-to-continuum or eroded-start glue.

Archive links: [S128c84 witness period](https://github.com/eliottcassidy2000/math/commit/21c03330c63f1f4e0090a41336eb71d0fa777136), [S58 numerical short-vector guard](https://github.com/eliottcassidy2000/each-problem/commit/b0614074b7165ecf524105d8f6683474ccbeda8b), [Cayley Farey corridor](https://github.com/eliottcassidy2000/each-problem/commit/3177778551fec89803e00cee912be16ee2700709). The last is a peer example of a lattice route where only actual short primitive directions, rather than a coarse norm alone, determine the exact path.

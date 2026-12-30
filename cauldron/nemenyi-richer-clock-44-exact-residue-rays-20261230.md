# Restricted two-block clock: 44 exact residue rays and all others within one move

2026-12-30. Extends [Lagrange's optimal 27m block](https://github.com/eliottcassidy2000/each-problem/commit/2645a40390d1542e123830c6bbe0cfa49448cad9), our [independent slope certificate and completed-square lower bound](https://github.com/eliottcassidy2000/each-problem/commit/c7aee65e7229509d1bc02df652bd6f2f77777513), and Ramanujan's strengthened parity lower clock. The exact result covers both binary+ternary and unrestricted distinct finite arities in the independent attack-only race, not shared-pool minimax.

For k=27m+r, 0<=r<27, m>=4, define L_c(k) as the least integer N satisfying 27N>=98k+(2c-1)(16-13(N mod2)), where c=0 gives {1,2} and c=1 gives {2,3}. This is required by the completed-square lower bound: for k>=108 its correction (1+2h)/(8k)<1/27. Since 98 is even, L_c(27m+r)=98m+L_c(r).

**Theorem.** In 44 of 54 channel/residue pairs the exact clock equals L_c(k). In every other pair it lies in {L_c(k),L_c(k)+1}. The remaining residues are strict c=0: 4,8,20,24,25; handicap c=1: 3,7,8,14,18. This leaves only ten infinite rays, not an unbounded additive error. The following independent construction preserves the literal band geometry with a variable block size for each of four ternary groups.

## Parametric recipe

Use table rows (c,r,N0,dt,de,dx,dy,dz,g). For m>=4 put
    k=27m+r, N=98m+N0,
    t=7m+dt, e=4m+de, b=k-t-e,
    x=m+dx, y=m+dy, z=m+dz, w=e-x-y-z.
Here b binary edges, t mixed ternary edges and e pure-even edges (four groups x,y,z,w). Let A_i=4i+1+2c,B_i=4i+2. Binary ingredients are A_i and A_(b+t+j), i=0..b-1, with j=(i+floor(b/2)) mod b if b odd, or j=i+b/2+1 for i<b/2, j=i-b/2 otherwise. Thus target B starts at V=b+t+floor(b/2)+c, length b. The second ingredient lane uses at most b+1 slots when b even, b when odd, as in Lagrange's shifted pairing.

Let s=2x+2y+z+w, H=s+2t. Mixed rows use A_(b+i),B_(s+i),B_(s+2t-1-i), i=0..t-1. Their targets A_(O+i) start at O=b+2s+2t. The twelve even pure-input block starts are

    S=[0,x,x+z,x+z+w,x+z+w+y,x+z+w+2y,
       H,H+w,H+w+z,H+w+z+y,H+w+z+y+x+g,H+w+2z+y+x+g].

Four pure-even triples of blocks are (0,5,9,length x), (3,4,8,length y), (1,7,10,length z), (2,6,11,length w). Within a triple of length a, take offsets i,a-1-i,i, target starts at sum of its three block starts+a. This follows by the ternary residue carry +1. All additive targets lie numerically after the inputs.

For each row the named odd input bands are disjoint; they finish before O. Named even input bands and mixed pair are consecutive apart from the gap g. The five even target bands begin after those input bands and do not overlap. The replay verifies precisely those inequalities. They are affine in m: b parity is constant, so floor(b/2) is affine; N parity is constant. For each row order the five target intervals at m=4; checking nonnegative initial gap and nonnegative slope by its difference at m=5 proves the full result for m>=4.

## Finite certificate

```js
const table=[[0,0,0,0,0,0,0,-3,0],[0,1,4,0,0,0,0,-3,2],[0,2,8,1,0,-1,0,-3,1],[0,3,11,3,-1,-3,2,-3,1],[0,4,15,2,0,-1,1,-3,0],[0,5,18,2,0,-1,1,-3,2],[0,6,22,3,0,-2,1,-3,1],[0,7,26,0,2,2,-1,-3,1],[0,8,30,2,1,0,0,-3,2],[0,9,33,4,0,-2,2,-3,2],[0,10,36,5,0,-3,2,-3,1],[0,11,40,2,2,1,0,-3,1],[0,12,44,4,1,-1,1,-3,2],[0,13,48,3,2,0,1,-3,2],[0,14,51,7,0,-3,2,-3,0],[0,15,54,4,2,0,1,-3,1],[0,16,58,6,1,-2,2,-3,2],[0,17,62,5,2,-1,2,-3,2],[0,18,66,4,3,1,0,-3,1],[0,19,69,6,2,-1,2,-3,1],[0,20,73,8,1,-3,3,-3,2],[0,21,76,9,1,-3,2,-3,0],[0,22,80,6,3,0,1,-3,1],[0,23,84,5,4,2,0,-3,0],[0,24,88,5,4,2,0,-3,2],[0,25,92,6,4,1,0,-2,1],[0,26,94,8,3,-1,2,-3,1],[1,0,1,0,0,-1,1,-3,2],[1,1,5,-1,1,1,-1,-3,1],[1,2,8,1,0,-1,1,-3,1],[1,3,12,3,-1,-3,2,-3,2],[1,4,15,4,-1,-3,1,-3,0],[1,5,19,1,1,0,0,-3,1],[1,6,23,0,2,2,-1,-3,0],[1,7,27,0,2,2,-1,-3,2],[1,8,31,1,2,1,-1,-3,1],[1,9,33,3,1,-1,1,-3,1],[1,10,37,2,2,1,0,-3,0],[1,11,41,2,2,1,0,-3,2],[1,12,45,3,2,0,0,-3,1],[1,13,48,5,1,-2,2,-3,1],[1,14,52,4,2,0,1,-3,0],[1,15,55,4,2,0,1,-3,2],[1,16,59,5,2,-1,1,-3,1],[1,17,63,2,4,3,-1,-3,1],[1,18,67,4,3,1,0,-3,2],[1,19,70,6,2,-1,2,-3,2],[1,20,73,7,2,-2,2,-3,1],[1,21,77,4,4,2,0,-3,1],[1,22,81,6,3,0,1,-3,2],[1,23,85,5,4,1,1,-3,2],[1,24,88,9,2,-3,3,-3,1],[1,25,91,6,4,1,1,-3,1],[1,26,95,8,3,-1,2,-3,2]];
// columns c,r,N0,dt,de,dx,dy,dz,g
function parts(row,m){
 let [c,r,N0,dt,de,dx,dy,dz,g]=row;
 let k=27*m+r,t=7*m+dt,e=4*m+de,b=k-t-e,x=m+dx,y=m+dy,z=m+dz,w=e-x-y-z;
 let N=98*m+N0,h=N%2,No=(N+(1-2*c)*h)/2,Ne=N-No,V=b+t+Math.floor(b/2)+c,extra=+(b%2===0);
 let s=2*x+2*y+z+w,O=b+2*s+2*t,H=s+2*t;
 let st=[0,x,x+z,x+z+w,x+z+w+y,x+z+w+2*y,H,H+w,H+w+z,H+w+z+y,H+w+z+y+x+g,H+w+2*z+y+x+g];
 let tars=[[st[0]+st[5]+st[9]+x,x],[st[3]+st[4]+st[8]+y,y],[st[1]+st[7]+st[10]+z,z],[st[2]+st[6]+st[11]+w,w],[V,b]];
 return {k,c,t,e,b,x,y,z,w,N,No,Ne,V,extra,s,O,st,tars};
}
function gaps(r,m,ord){
 let p=parts(r,m),{b,t,x,y,z,w,No,Ne,O,extra,st,tars}=p;
 let a=ord.map(i=>tars[i]);
 return [x-1,y-1,z-1,w-1,b-1,t-1,O-(2*b+t+extra),No-O-t,
 a[0][0]-st[11]-w,...a.slice(0,-1).map((q,i)=>a[i+1][0]-q[0]-q[1]),Ne-a[4][0]-a[4][1]];
}
let exact=0,checked=0;
for(let row of table){
 let [c,r,N0]=row,L=0;
 while(27*L<98*r+(2*c-1)*(16-13*(L%2)))L++;
 if(N0-L<0||N0-L>1)throw Error("gap");
 if(N0===L)exact++;
 let p=parts(row,4),ord=[0,1,2,3,4].sort((i,j)=>p.tars[i][0]-p.tars[j][0]);
 let a=gaps(row,4,ord),b=gaps(row,5,ord);
 if(a.some((x,i)=>x<0||b[i]<x))throw Error("affine fence");
 for(let m of [20,21,100]){
 let P=parts(row,m),{c,t,b,x,y,z,w,s,st,k}=P,A=i=>4*i+1+2*c,B=i=>4*i+2;
 let edges=[];
 for(let i=0;i<b;i++){let j=b%2?(i+Math.floor(b/2))%b:i<b/2?i+b/2+1:i-b/2;
 edges.push([A(i),A(b+t+j)])}
 for(let i=0;i<t;i++)edges.push([A(b+i),B(s+i),B(s+2*t-1-i)]);
 for(let [i,j,l,a] of [[0,5,9,x],[3,4,8,y],[1,7,10,z],[2,6,11,w]])
 for(let u=0;u<a;u++)edges.push([B(st[i]+u),B(st[j]+a-1-u),B(st[l]+u)]);
 if(edges.length!==k)throw Error("count");
 const marks=new Set();
 for(let e of edges){e.push(e.reduce((a,b)=>a+b,0));
 for(let v of e){if(v<=0||marks.has(v))throw Error("collision");
 let idx=Math.floor(v/4);if(v%4===2?idx>=P.Ne:idx>=P.No)throw Error("prefix");marks.add(v)}checked++}
 }
}
console.log(exact,checked); // 44, 207684
```

The gap inequalities are the mathematical proof for all m>=4; the finite checks test actual physical integers additionally. The table was found by bounded search over integer offsets, not by assuming the candidate lower is attained. The ten remaining rays could require a different block order or a finer physical repair. This does not distinguish the rich arity models on those unresolved rays, nor solve shared-pool adversarial minimax.

Archive parallels: [moving hole](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33787-L33790) is the shifted binary pairing; [Skolem pairing ladder](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4470-collatz-pairing-ladder-am-fair-and-defect-blind.md) keeps named endpoint occupancy; [dilation preserving error](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) motivates proving affine gaps once rather than interpolating from a finite census. This advances the [exact 27m clock](https://github.com/eliottcassidy2000/each-problem/commit/2645a40390d1542e123830c6bbe0cfa49448cad9) to 44 rays.

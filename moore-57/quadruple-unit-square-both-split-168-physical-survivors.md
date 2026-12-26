# Alternating quadruple/unit square: both-split survives, mixed modes excluded

Correction to the proposed all-split obstruction [Parmenides proof](https://github.com/eliottcassidy2000/each-problem/commit/60931b8667872cf843ebbf6f2a32fe9573101158), and extension of Lagrange's coherent-seam classification. Restricted four-cell window in seven-head (4,1,1) chart. Our tests include all physical triangles/4-cycles AND any common neighbor of two same-branch sites, forbidden because of their head. They do not add the two missing unit seams or external branches.

Label cells X,Y,Z,W, quadruple XY and WZ, unit XW and YZ. In any split-involving alternating square the clock phases are 1,-1,1,-1 respectively (as the split unit and two quad edges invert). Use cyclic branch coordinate mod7 with quad XY shifts D={2,4,5,6}, WZ shifts -D. In each 2x2 block choose the switch bit 1 only for d=6 in local generator coordinate. This is valid: its signed circulant row [0,0,1,0,1,1,-1] has zero autocorrelation at all six nonzero shifts. By the previous unique gauge lemma it suffices to fix both quad banks in this form.

A split unit XW has two bits per branch: source register A_i and target B_j. For h=0,1 set shift d_h=1,3; the edge is (i,A_i XOR h) to (i+d_h,B_{i+d_h} XOR h). This exhausts all 2^14 split unit matchings, with no duplication. YZ uses reversed shifts and its own registers. A coherent unit uses a single shift 1 or3 (reversed on YZ) with seven switch bits.

**Exact results:** two coherent modes have Lagrange's all-1/all-3 surviving possibilities. Every mixed split/coherent case has zero solutions for either coherent shift. **Both split has exactly 168 solutions** with the two quad banks fixed; each admitted XW register has exactly one corresponding YZ register. The 168 XW registers fall in six orbits of size28 under common branch translation and the independent whole-pair site swaps. Representatives encoded A+128B: 1461,2474,2485,2701,2738,2739.

For absolute clarity, one local counterexample to the assertion that any split unit square is impossible is XW A=53,B=11 (combined 1461); YZ A=37,B=35. It gives 56 physical sites, degree five in this four-cell window, no triangles, no 4-cycles, and no common neighbor of distinct same-branch sites. All 168 survivors pass these checks. The remaining sixth edge from each site is not supplied, hence this is not a complete Moore component.

## Exhaustive replay

```js
const mod=x=>(x%7+7)%7,S=[2,4,5,6];
const XY=Array.from({length:14},(_,v)=>S.map(d=>2*mod((v>>1)+d)+((v&1)^(d===6))));
const WZ=Array.from({length:14},(_,v)=>S.map(d=>2*mod((v>>1)-d)+((v&1)^(d===6))));
function unit(split,phase,z){let A=Array(14);for(let i=0;i<7;i++)if(!split){for(let s=0;s<2;s++)A[2*i+s]=2*mod(i+phase)+((z>>i&1)^s)}else for(let h=0;h<2;h++){let j=mod(i+phase*(h?3:1));A[2*i+((z>>i&1)^h)]=2*j+((z>>(7+j)&1)^h)}return A}
function verify(XW,YZ){let E=Array.from({length:56},()=>[]);function add(i,j){E[i].push(j);E[j].push(i)}
 for(let i=0;i<14;i++){for(let y of XY[i])add(i,14+y);for(let z of WZ[i])add(42+i,28+z);add(i,42+XW[i]);add(14+i,28+YZ[i]);}
 if(E.some(a=>a.length!==5))throw Error("degree");
 for(let a=0;a<56;a++)for(let b=a+1;b<56;b++){let c=E[a].filter(v=>E[b].includes(v));if(c.length>1||c.length&&E[a].includes(b)||c.length&&((a%14)>>1)===((b%14)>>1))throw Error("physical conflict");}}
function count(m1,m2,aa=1,cc=1){let total=0,hist={},records=[];
 for(let x=0;x<1<<(m1?14:7);x++){let XW=unit(m1,m1?1:aa,x),f=Array(14).fill(0);
  // Forbidden YZ edges: every actual path Y-X-W-Z.
  for(let i=0;i<14;i++)for(let y of XY[i])for(let z of WZ[XW[i]])f[y]|=1<<z;
  let c=0;
  if(!m2){let k=1;for(let i=0;i<7;i++){let j=mod(i-cc),v=0;for(let b=0;b<2;b++)if([0,1].every(s=>!(f[2*i+s]>>(2*j+(s^b))&1)))v++;k*=v;}c=k}
  else for(let y=0;y<128;y++){let q=Array(7).fill(3);
    for(let i=0;i<7;i++)for(let h=0;h<2;h++){let j=mod(i-(h?3:1)),s=(y>>i&1)^h,ban=f[2*i+s];for(let b=0;b<2;b++)if(ban>>(2*j+(b^h))&1)q[j]&=~(1<<b);}
    let v=1;for(let a of q)v*=a===3?2:a?1:0;c+=v;
    if(v){if(v!==1)throw Error("unexpected multiplicity");let b=q.reduce((t,a,j)=>t+((a===2?1:0)<<j),0);verify(XW,unit(true,-1,y+128*b));records.push([x,y,b]);}}
  total+=c;hist[c]=(hist[c]??0)+1;}
 return{total,hist,records}}
for(let a of [1,3]){if(count(0,1,a).total||count(1,0,1,a).total)throw Error("mixed");}
let r=count(1,1);if(r.total!==168||r.hist[0]!==16216||r.hist[1]!==168)throw Error("split census");
```

We keep the all-coherent proof, but the all-split exclusion needs an additional condition outside this four-cell window; a literal branch-count estimate cannot rule out an explicitly checked window. The next test is gluing the six orbit types across a second alternating square with shared quadruple contacts.

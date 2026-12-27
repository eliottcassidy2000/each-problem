# S52: exact relative groups, no odd-even Boolean premise

Source [S52](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6). LES gives 0→coker(H_p(A)→H_p(T))→H_p(T,A)→ker(H_(p−1)(A)→H_(p−1)(T))→0. The archived subtraction requires vanishing of the last kernel; universal even-degree vanishing was not established. Free right term gives noncanonical integral splitting.

Paley7 steps 1,2,4 mod7: signed packets as in S51o and differential derived in S53. Card deleting 0 keeps packets whose every prefix submultiset avoids 0. Integral Ω ranks p0..6 (6,15,21,18,9,3,0), d ranks (0,5,10,11,6,3,0). Unit pivots, zero residual; images saturated, homology free. H3=Z,H0=Z, others zero. No higher chains by prefix lemma. Imposing distinct-vertex submultiset exclusion gives same card basis. Distinct full parent excludes every nonempty zero-sum submultiset, giving Ω p0..7 (7,21,42,63,63,42,21,0), d ranks (0,6,15,27,36,21,21,0), unit pivots. H4=Z^6 integrally.

S53 proves regular full parent positive acyclicity in ALL degrees. LES for ANY single deletion (rotation symmetry): regular H4(T,A)=Z, all other relative groups vanish; distinct parent 0→Z^6→H4(T,A)→Z→0, hence H4=Z^7, all other relative groups vanish. Both conventions kill child H3; even relative homology nonzero.

Exact executable replay (0 regular card,1 distinct card,-2 distinct parent):
```js
function B(p,mode){let res=[];for(let r=0;r<7;r++)for(let a=0;a<=p;a++)for(let b=0;b<=p-a;b++){let m=[a,b,p-a-b],ok=true;for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)for(let k=0;k<=m[2];k++){let z=(i+2*j+4*k)%7;if((mode===0||mode===1)&&(r+z)%7===0)ok=false;if((mode===-2||mode===1)&&i+j+k>0&&z===0)ok=false}if(ok)res.push([r,...m])}return res}
function mat(p,mode){let base=B(p,mode),low=B(p-1,mode),idx=new Map(low.map((v,i)=>[v.join(","),i])),M=low.map(()=>Array(base.length).fill(0));for(let c=0;c<base.length;c++){let [r,...m]=base[c];function put(r,m,v){let k=idx.get([r,...m].join(","));if(k===undefined)throw Error("out of basis");M[k][c]+=v}for(let i=0;i<3;i++){let sign=(-1)**m.slice(0,i).reduce((a,b)=>a+b,0);if(m[i]){let n=m.slice();n[i]--;put((r+(1<<i))%7,n,sign);put(r,n,sign*(-1)**m[i])}let j=(i+1)%3;if(m[i]>=2&&m[j]%2===0){let n=m.slice();n[i]-=2;n[j]++;put(r,n,(-1)**(1+m.slice(0,j).reduce((a,b)=>a+b,0)))}}}return M}
function rank(M){M=M.map(x=>x.slice());let rows=M.length,cols=M[0]?.length||0,k=0;while(k<rows&&k<cols){let hit=null;for(let i=k;i<rows&&!hit;i++)for(let j=k;j<cols;j++)if(Math.abs(M[i][j])===1){hit=[i,j];break}if(!hit)break;let [i,j]=hit;[M[k],M[i]]=[M[i],M[k]];for(let r=0;r<rows;r++)[M[r][k],M[r][j]]=[M[r][j],M[r][k]];for(let r=k+1;r<rows;r++){let q=M[r][k]/M[k][k];for(let s=k;s<cols;s++)M[r][s]-=q*M[k][s]}k++}if(M.slice(k).some(row=>row.slice(k).some(x=>x)))throw Error("nonunit residual");return k}
for(let mode of [0,1,-2])console.log([mode,Array.from({length:8},(_,p)=>[B(p,mode).length,p?rank(mat(p,mode)):0])]);
```

# Independent audit of the moving-mark +4 obstruction and exact interior repairs

Source: [Weil's all-m moving-mark suffix certificate](https://github.com/eliottcassidy2000/each-problem/commit/933c6e88933f1126118a16f959c6bb0476775895), extending the [archived feedback-mark packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/orbit_spectrum_session_20261103/coverage/NOTE.md). This independently verifies the all-m theorem for suffixes and supplies literal counterexamples to extending that obstruction to arbitrary interior insertion.

## 1. Audit

Let T_m have marks x→y and ascending old clones c_1,...,c_m with y→c_i→x. Its single word is 2^m, where bit 0 says x beats the chain vertex and bit 1 says y beats it. H(T_m)=2^m+1, so the target 3H(T_m)+4 is 3·2^m+7.

The feedback-pair chart classification is exact: deleting two clones leaves a triangle with x,y for m≥3. Deleting (clone,x) puts that clone first in the ordered mark pair and leaves y at the beginning of the spine; the word is A(i,j)=2·0^i·1^j. Deleting (y,clone) puts y first in the ordered mark pair and x at the end of the spine; the word is B(i,j)=1^i·3^j·2. In both cases i+j=m−1. Deleting (x,y) recovers 2^m.

For either order of the two apices in a Hamilton path, the chain splits into three ordered bins: before, between, and after the apices. Each bin is internally increasing. Its first and last contact letters decide legality, including the empty middle bin, which is allowed precisely when that apex order follows their arc. For a long constant run, only the subset of bins occupied matters to these first/last contacts; assignments onto a given r-bin subset number U(i,r)=r!S(i,r). This proves the nonnegative coefficient expansion used in the source for all i,j, not merely the tested sizes.

I independently replaced the source's slot-enumeration count by a literal labeled subset Hamilton-path dynamic program on every one of the 2,048 small boards determining the coefficient matrices. It reproduced all 9,984 rectangle classifications: 9,507 above, 438 below, 39 residual. In particular every length-three suffix ending in a non-3 exceeds target on its entire parameter space. The seven residual coefficient matrices and all residual domains matched the source exactly. Substituting the U(n,r) formulas verifies the seven stated non-equalities. The reduction from arbitrary suffix length is valid because trailing 3 letters are sinks and because every Hamilton path of an induced subtournament extends injectively to a Hamilton path of the larger tournament (insert one vertex at a time, then restrict back).

The original fixed pair 2^m can be included in exactly the same finite rectangle method, independently of the inherited CL1/C1--C4 cone. For suffixes of lengths 0..3 ending non-3, recover univariate coefficients c_r from m=0..3, then check each m=3..7 or tail m≥8. Every length-three suffix exceeds target. All short cells are resolved except three tail cases: suffix 0 or 1 has coefficients (1,5,3,0), and suffix 32 has (5,9,3,0). Their exact counts for m≥8 are 3·2^m−1 and 3·2^m+3 respectively. None equals 3·2^m+7. This independently verifies all three feedback chart families by the same finite method.

## 2. Positive interior repairs with the original marks retained

The suffix theorem is sharp as an operation-level restriction, not an absolute induced-extension obstruction. The following all-old-arcs-preserved examples are literal two-apex interior insertions:

| m | original word | new word | H |
|---:|---|---|---:|
| 3 | 222 | 20202 | 31 |
| 3 | 222 | 23232 | 31 |
| 6 | 222222 | 20220222 | 199 |
| 6 | 222222 | 22232232 | 199 |

For m=3, 31=3·9+4; for m=6, 199=3·65+4. In each case deleting the two non-2 letters recovers the full old marked word. Literal subset DP verifies these counts. For example, row out-neighbor masks of word 20202 in the order x,y,chain are [2,84,121,115,97,67,1], and for 20220222 they are [2,948,1017,1011,993,961,899,769,513,1].

### Exact classification of the two-zero interior family

For a,b,c≥1, write w=2^a 0 2^b 0 2^c. A three-run version of the same bin expansion has the following nonzero coefficients for positive occupied run counts (all omitted entries zero):

    c_111=31,c_112=11,c_121=15,c_122=6,
    c_211=21,c_212=8,c_221=10,c_222=4.

These come from the exact 4×4×4 univariate tensor interpolation given below, using literal DP. Write A=2^a,B=2^b,C=2^c. Substitution of U(n,1)=1 and U(n,2)=2^n−2 for n>0 gives

    H=4ABC+2AB−2BC+A−B−C+1.

Thus H=3ABC+7 iff

    B[C(A−2)+2A−1]+A−C−6=0.

If A≥4, the expression is positive (B≥2,C≥2). Therefore A=2, and the equation becomes C=3B−4. For B=2,4 this gives C=2,8; for b≥3, the integer 3·2^b−4 has 2-adic valuation exactly 2 and odd part greater than 1, and cannot be a power of 2. Consequently this entire family realizes the target at exactly (a,b,c)=(1,1,1),(1,2,3). This explains the two interior witnesses symbolically, rather than fitting a finite sequence.

## 3. Broader finite controls

Exhaust all original and re-marked charts, inserting one or two new letters in arbitrary gaps (including boundary gaps, and both new letters in one gap), leaving the old chain order unchanged. In the following table, counts are marked construction descriptions, not isomorphism classes.

| m | one insertion target hits | two insertion target hits |
|---:|---:|---:|
| 3 | 0 | 8 |
| 4 | 0 | 0 |
| 5 | 0 | 0 |
| 6 | 0 | 14 |
| 7,…,15 | 0 | 0 |

This finite bank does not prove that other m never admit general interior insertions.

Also allow arbitrary contacts from one or two new vertices to every old vertex, preserving the whole old tournament, without the two-apex restriction. The new pair's arc can be fixed a→b because their labels are interchangeable. Literal subset DP tested all one-vertex extensions for m=3,…,8: no target hits. For two vertices m4 and m5, it exhaustively tested all 4,096 and 16,384 contact boards respectively, with no target hits. At m3 and m6 it stopped after finding positive witnesses (785 and 57,473 contact boards examined), consistent with the explicit interior examples. The arbitrary two-vertex search was not attempted for m≥7 and no such exclusion is claimed.

## Reproducible independent JavaScript

This code directly generates orientation rows and runs the subset DP. The 32-state routine is an independent compressed bin computation used for the much larger interior bank. It counts the same first/last conditions and is checked against every small board used for interpolation. Numerical intermediates in these finite checks are exact safe integers.

```js
function need(x){if(!x)throw Error("certificate");}
function HRows(rows){
  let n=rows.length,N=1<<n,D=new Uint32Array(N*n);
  for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;
  for(let s=1;s<N;s++)for(let z=s;z;z&=z-1){
    let i=31-Math.clz32(z&-z),p=D[s*n+i];if(!p)continue;
    for(let t=rows[i]&~s;t;t&=t-1){let b=t&-t,j=31-Math.clz32(b);D[(s|b)*n+j]+=p;}
  }
  let h=0;for(let i=0;i<n;i++)h+=D[(N-1)*n+i];return h;
}
function rows(w){
  let n=w.length+2,A=new Uint32Array(n);A[0]=2;
  for(let i=2;i<n;i++){
    let b=+w[i-2];for(let a=0;a<2;a++){if(b>>a&1)A[a]|=1<<i;else A[i]|=1<<a;}
    for(let j=i+1;j<n;j++)A[i]|=1<<j;
  }return A;
}
const H=w=>HRows(rows(w));
function HB(w){
  let total=0;
  for(let a=0;a<2;a++){
    let b=1-a,D=new Array(32).fill(0);D[0]=1;
    for(let chr of w){
      let c=+chr,N=new Array(32).fill(0);
      for(let k=0;k<32;k++)if(D[k]){
        N[((k&~8)|1)|((c>>a&1?0:1)<<3)]+=D[k];
        if(k&2||c>>a&1)N[((k&~16)|2)|((c>>b&1?0:1)<<4)]+=D[k];
        if(k&4||c>>b&1)N[k|4]+=D[k];
      }D=N;
    }
    for(let k=0;k<32;k++)if((!(k&1)||k&8)&&(!(k&2)||k&16)&&(!a||k&2))total+=D[k];
  }return total;
}
const U=n=>n===0?[1,0,0,0]:[0,1,2**n-2,3**n-3*2**n+3];
const R=n=>n<8?{L:U(n),H:U(n)}:{L:[0,0,254,3**8-3*256+3],H:[0,1,256,Infinity]};
let words=[""];
for(let l=1;l<=3;l++)for(let i=0;i<4**l;i++){let w=i.toString(4).padStart(l,"0");if(!w.endsWith("3"))words.push(w);}
function coeff(f,w){
  let c=Array.from({length:4},()=>Array(4).fill(0));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    let v=(f===1?"2"+"0".repeat(i)+"1".repeat(j):"1".repeat(i)+"3".repeat(j)+"2")+w;
    let h=H(v);need(h===HB(v));
    for(let r=0;r<=i;r++)for(let s=0;s<=j;s++)if(r!==i||s!==j)h-=c[r][s]*U(i)[r]*U(j)[s];
    c[i][j]=h/(U(i)[i]*U(j)[j]);need(Number.isInteger(c[i][j])&&c[i][j]>=0);
  }return c;
}
const lanes={
 "1:0":[[5,15,11,2],[9,27,21,4],[4,12,10,2],[0,0,0,0]],
 "1:02":[[9,31,30,8],[15,55,55,16],[6,23,25,8],[0,0,0,0]],
 "1:31":[[9,15,6,0],[15,27,12,0],[6,12,6,0],[0,0,0,0]],
 "1:32":[[9,23,18,4],[17,41,32,8],[6,16,14,4],[0,0,0,0]],
 "2:0":[[5,15,13,2],[13,33,25,4],[6,16,12,2],[0,0,0,0]],
 "2:2":[[5,11,6,0],[11,23,12,0],[6,12,6,0],[0,0,0,0]],
 "2:31":[[9,23,18,4],[17,41,32,8],[6,16,14,4],[0,0,0,0]]
};
let above=0,below=0,residual=0;
for(let f of [1,2])for(let w of words){
  let c=coeff(f,w);
  for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){
    if(i+j<2)continue;let a=R(i),b=R(j),lo=0,hi=0;
    for(let r=0;r<4;r++)for(let s=0;s<4;s++)if(c[r][s]){
      lo+=c[r][s]*a.L[r]*b.L[s];
      if(a.H[r]&&b.H[s])hi+=c[r][s]*a.H[r]*b.H[s];
    }
    let t=6*2**(i+j);if(lo>t+7){above++;continue;}need(w.length<3);
    if(hi<t+(i<8&&j<8?7:0)){below++;continue;}
    let key=f+":"+w;need(JSON.stringify(c)===JSON.stringify(lanes[key]));
    need(key==="1:31"||key==="2:2"||(i===8&&j===(key==="1:0"?1:0)));residual++;
  }
}
need(above===9507&&below===438&&residual===39);
let extra=[];
for(let w of words){
 let c=[];for(let i=0;i<4;i++){let h=H("2".repeat(i)+w);for(let r=0;r<i;r++)h-=c[r]*U(i)[r];c[i]=h/U(i)[i];need(c[i]>=0&&Number.isInteger(c[i]));}
 for(let m=3;m<=8;m++){let a=R(m),lo=0,hi=0;for(let r=0;r<4;r++)if(c[r]){lo+=c[r]*a.L[r];if(a.H[r])hi+=c[r]*a.H[r];}
  let t=3*2**m;if(lo>t+7)continue;need(w.length<3);
  if(hi<t+(m<8?7:0))continue;extra.push([w,m,c]);
 }
}
need(JSON.stringify(extra)===JSON.stringify([["0",8,[1,5,3,0]],["1",8,[1,5,3,0]],["32",8,[5,9,3,0]]]));
let C=Array.from({length:4},()=>Array.from({length:4},()=>Array(4).fill(0)));
for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++){
 let h=H("2".repeat(i)+"0"+"2".repeat(j)+"0"+"2".repeat(k));
 for(let a=0;a<=i;a++)for(let b=0;b<=j;b++)for(let d=0;d<=k;d++)if(a!==i||b!==j||d!==k)h-=C[a][b][d]*U(i)[a]*U(j)[b]*U(k)[d];
 C[i][j][k]=h/(U(i)[i]*U(j)[j]*U(k)[k]);need(C[i][j][k]>=0&&Number.isInteger(C[i][j][k]));
}
let nz=[];for(let a=1;a<4;a++)for(let b=1;b<4;b++)for(let d=1;d<4;d++)if(C[a][b][d])nz.push([a,b,d,C[a][b][d]]);
need(JSON.stringify(nz)===JSON.stringify([[1,1,1,31],[1,1,2,11],[1,2,1,15],[1,2,2,6],[2,1,1,21],[2,1,2,8],[2,2,1,10],[2,2,2,4]]));
for(let w of ["20202","23232","20220222","22232232"])console.log(w,H(w));
for(let m=3;m<=15;m++){
 let target=3*2**m+7,charts=["2".repeat(m)];for(let i=0;i<m;i++){let j=m-1-i;charts.push("2"+"0".repeat(i)+"1".repeat(j),"1".repeat(i)+"3".repeat(j)+"2");}
 let one=0,two=0;
 for(let w of charts){
  for(let p=0;p<=m;p++)for(let a=0;a<4;a++)one+=HB(w.slice(0,p)+a+w.slice(p))===target;
  for(let p=0;p<=m;p++)for(let q=p;q<=m;q++)for(let a=0;a<4;a++)for(let b=0;b<4;b++)two+=HB(w.slice(0,p)+a+w.slice(p,q)+b+w.slice(q))===target;
 }need(one===0&&two===(m===3?8:m===6?14:0));console.log(m,one,two);
}
function extend(A,masks){
 let n=A.length,B=new Uint32Array(n+masks.length);B.set(A);
 for(let t=0;t<masks.length;t++){let u=n+t;for(let i=0;i<n;i++){if(masks[t]>>i&1)B[u]|=1<<i;else B[i]|=1<<u;}for(let j=u+1;j<B.length;j++)B[u]|=1<<j;}
 return B;
}
for(let m=3;m<=8;m++){
 let A=rows("2".repeat(m)),n=A.length,target=3*2**m+7;let hit1=null,hit2=null,checks=0;
 for(let a=0;a<1<<n;a++)if(HRows(extend(A,[a]))===target){hit1=a;break;}
 need(hit1===null);
 if(m<=6){outer:for(let a=0;a<1<<n;a++)for(let b=0;b<1<<n;b++){checks++;if(HRows(extend(A,[a,b]))===target){hit2=[a,b];break outer;}}}
 console.log(m,hit1,hit2,checks);
}
```

## Scope

The all-size theorem concerns a particular re-marked **suffix** mechanism. The two explicit interior witnesses genuinely preserve the source but do not extend to every m. The two-zero family is exactly classified, and the larger interior/arbitrary contact banks are finite results with limits stated above. Neither this audit nor these insertions settle unrestricted Chan–Pak.

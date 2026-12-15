# A downward three-hot-mark interaction breaks the 248-gap guard

The [one-mark stepped guard](https://github.com/eliottcassidy2000/math/commit/3e32352f42dbc4658a0f860a37405933c5a0bba8) keeps all heights outside {0,4} exact. That proviso matters. On the same depth-172 prime strip and on the same staggered guard, fix +98 at its actual 4, leave the ordinary 0/4 switches arbitrary, and *relax exactly three hot marks*: the consecutive heights at offsets +40,+41,+42, which are actually (24,22,24). Let them vary independently downward, preserving their mod-four residues. All other heights outside {0,4} stay exact.

The exact guard fails precisely when **the three hot heights are (0,2,0) or (4,2,0), and none of the cold switches at +44,+48,+50 is flipped**. In either case it fails only at the right descent +66 at depth 203, with height 8 for the reference cold assignment. This is not a prime variant; it is an exact joint completion of the specified local magnitude envelope.

In particular:
- Every proper subset of the three hot marks can be relaxed with **all** the original cold switches free, and the fixed guard still passes.
- Relaxing all three to their individual upper bounds is unsafe. The synthetic example (4,2,0) changes no mod-four label and never raises a hot mark.
- Given the +98 value and the other premises, exactly one extra coordinate read suffices to certify the actual safe guard: confirm any one of these three hot marks. With zero such reads, the counterexample is indistinguishable. Equivalently any one of the three weaker statements h_40>4, h_41>2, h_42>0 suffices.

This is a difference between an independently valid relaxation and a simultaneously valid relaxation of the same three-piece joint witness, not a lower bound on arithmetic access. It isolates a failure of replacing exact high marks by bare upper bounds without claiming that all 31 hot marks must be read.

## Replay

For each of the 294 allowed hot triples, build the exact multi-terminal diagram on the remaining cold switches, using the original recurrence and reusing each variable across parents. The only two nonzero final Boolean diagrams contain exactly the three named cold switches and are true on their one reference assignment. The replay confirms the two guard addresses and the final truth tables.
```js
function source(){
const A=191905000,B=191918000,K=191913031,c=new Uint8Array(B-A+1),s=new Uint8Array(Math.floor(Math.sqrt(B))+1);
for(let p=2;p<s.length;p++)if(!s[p]){for(let j=p*p;j<s.length;j+=p)s[j]=1;for(let j=Math.ceil(A/p)*p;j<=B;j+=p)c[j-A]=1;}
const P=[];for(let v=A;v<=B;v++)if(!c[v-A])P.push(v);
const k=P.indexOf(K),R=[P,P.slice(1).map((v,i)=>v-P[i])];if(R[1][k-1]!==248)throw Error("gap");
for(let d=2;d<=190;d++)R[d]=R[d-1].slice(1).map((v,i)=>Math.abs(v-R[d-1][i]));
return {P,k,val:(d,j)=>R[d][k+j-d]};
}
const {val}=source(),lo=-70,hi=120,base=Array.from({length:191},(_,i)=>val(172,i+lo));
function test(a,b,c){
const raw=base.slice();[a,b,c].forEach((v,i)=>raw[40+i-lo]=v);
const max=Math.max(...raw),U=Array(max+1).fill(Infinity),L=[],R=[],unique=new Map,memo=new Map,bool=new Map();
function mk(i,l,r){if(l===r)return l;const k=i+','+l+','+r;let a=unique.get(k);if(a!==undefined)return a;const x=U.length;if(x>1200000)throw Error('size limit');U.push(i);L[x]=l;R[x]=r;unique.set(k,x);return x;}
function op(a,b,mode){if(a>b)[a,b]=[b,a];if(a===b)return mode?a:0;if(b<=max)return mode?a|b:Math.abs(b-a);const m=mode?bool:memo,k=a+','+b;let q=m.get(k);if(q!==undefined)return q;const u=Math.min(U[a],U[b]);q=mk(u,op(U[a]===u?L[a]:a,U[b]===u?L[b]:b,mode),op(U[a]===u?R[a]:a,U[b]===u?R[b]:b,mode));m.set(k,q);return q;}
const mt=new Map();
function hot(a){if(a<=max)return +(a>4);if(mt.has(a))return mt.get(a);const q=mk(U[a],hot(L[a]),hot(R[a]));mt.set(a,q);return q;}
const cells=[];let row=raw.map((x,i)=>[0,4].includes(x)&&![40,41,42,98].includes(lo+i)?mk(lo+i,x,4-x):x), F=0,trace=[];
const G=j=>j>=0&&j<=65?63:j>=96&&j<=97?3:j>=104&&j<=108?4:0;
for(let d=0;d<=63;d++){
 for(let j=lo+d+1;j<=hi;j++)if(d>=G(j)&&d<=Math.max(G(j),G(j-1))){
   cells.push([j,d]);const q=hot(row[j-lo]);if(q){F=op(F,q,true);trace.push([j,d,q]);}
 }
 for(let i=row.length-1;i>d;i--)row[i]=op(row[i-1],row[i],false);
}

let truth=[];
for(let i=0;i<8;i++){
 let p=F;
 while(p>max){
  const k=[44,48,50].indexOf(U[p]);if(k<0)throw Error(U[p]);
  p=(i>>k&1)?R[p]:L[p];
 }
 truth.push(p);
}
return {truth,trace};
}
let cases=0;
for(let a=0;a<=24;a+=4)for(let b=2;b<=22;b+=4)for(let c=0;c<=24;c+=4){
 const x=test(a,b,c),bad=a<=4&&b===2&&c===0;
 if(x.truth.join()!==(bad?"1,0,0,0,0,0,0,0":"0,0,0,0,0,0,0,0"))throw Error([a,b,c,x]);
 if(bad&&x.trace.map(([j,d])=>[j,d].join()).join(";")!=="66,31")throw Error(x);
 cases++;
}
if(cases!==294)throw Error(cases);

```

# One blue score strip has opposite reflected-mask changes

Use the [converse-normalized rank-strip law](https://github.com/eliottcassidy2000/each-problem/commit/f0aa6dd73ae511a500f84c6aba42d9ffdbdf539e) and the [named reflection centralizer formula](https://github.com/eliottcassidy2000/each-problem/commit/5e3104897d4168ce32731b263fe2ab5f1948a10f). Orient the fixed path 0→1→...→5. List nonpath pairs lexicographically, with 1 meaning lower→higher. Masks 983 and 366 have complementary masks 40 and 657 respectively. All four are strong; reversal i↦5−i is a literal anti-involution on all four.

Both lines have the identical named source score vector (4,3,3,2,2,1) and the identical converse-normalized target vector (3,3,3,2,2,2). Thus they have the same strict score-orbit strip, consisting of −1 at ranks 1 through 5, and a cyclic-triangle increase of one. The actual reflected counts are:

| line | named anti-paths | named centralizer | reflection-fixed masks |
| --- | --- | --- | --- |
| 983→40 | 7→9 | 1→3 | 7→3 |
| 366→657 | 7→9 | 1→1 | 7→9 |

So reflected mask counts distinguish even these two lines with identical named raw anti-path transitions. Neither the strip nor the raw anti-path pair determines the direction of reflected mask change. The mechanism is precisely the centralizer. The endpoints in each of the equal-score comparisons are nonisomorphic: ordinary Hamilton counts are 37 versus 29 at the source, and 45 versus 41 at the raw target.

Replay enumerates all 720 orders, computing both the named and quotient counts independently. The strong check uses the strict Landau inequalities; a nonstrong tournament has a proper terminal SCC whose outdegree sum attains equality.
```js
const n=6,E=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)E.push([i,j]);const P=[];function go(s=[]){if(s.length===n)P.push(s);else for(let i=0;i<n;i++)if(!s.includes(i))go([...s,i]);}go();
function test(m){const A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n-1;i++)A[i][i+1]=1;for(let k=0;k<E.length;k++){let [i,j]=E[k];A[i][j]=(m>>k)&1;A[j][i]=1-A[i][j];}
const D=A.map(row=>row.reduce((x,y)=>x+y,0));if(!E.every(([i,j])=>A[i][j]===A[n-1-j][n-1-i]))throw Error("blue");let F=new Set(), h=0,H=0,I=0,C=0,all=new Set();
for(const q of P){ if(q.every((a,i)=>q.every((b,j)=>A[a][b]===A[i][j]))){I++;if(q.every((a,i)=>a===n-1-q[n-1-i]))C++;}
if(!q.slice(1).every((v,i)=>A[q[i]][v]))continue;H++;if(q.every((a,i)=>a===n-1-q[n-1-i]))h++;
let z=0;E.forEach(([i,j],k)=>z|=A[q[i]][q[j]]<<k);all.add(z);if(E.every(([i,j])=>A[q[i]][q[j]]===A[q[n-1-j]][q[n-1-i]]))F.add(z);}
if(F.size*C!==h)throw Error("centralizer");for(let k=1;k<n;k++)if(D.slice().sort((a,b)=>a-b).slice(0,k).reduce((a,b)=>a+b,0)<=k*(k-1)/2)throw Error("not strong");
return [m,D,H,h,C,F.size,Math.min(...all)];
}const result=[983,40,366,657].map(test);
if(JSON.stringify(result)!==JSON.stringify([[983,[4,3,3,2,2,1],37,7,1,7,26],[40,[2,2,2,3,3,3],45,9,3,3,40],[366,[4,3,3,2,2,1],29,7,1,7,4],[657,[2,2,2,3,3,3],41,9,1,9,28]]))throw Error('receipt');
```

Archive lenses: [S161's named-source carry fingerprints](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S161.md) distinguish matching jumps from matching sources; [S137's tied-owner boundaries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S137.md) motivate retaining the hidden owner when scalar scores tie; [S242's actual graft content](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S242.md) emphasizes that a quotient factor has to come from a physical witness. Here that witness is the order-three reflection centralizer on mask 40, rather than an inferred divisor of H. No claim of a complete blue-line census or unrestricted spectrum.

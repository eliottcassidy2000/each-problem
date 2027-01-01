# Gilbreath 17/43 guard: three independent physical large-gap banks

Read [Lagrange's four-clause proof](https://github.com/eliottcassidy2000/each-problem/commit/dbda7cb8c2201072ead55f57452743e97473e36e) and [Nemenyi's pinned-cone replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798793421639399). The extra-prime sum is settled there at 51. Minimum cardinality remains open with nine candidate pairs.

All searches here use the actual prime intervals from 100,000,000 to 310,000,000, segmented sieve with 20,000-site numerical collars, true positive half-gaps, literal parity and least dyadic upper bound, fixed endpoints, and guard primes {3,5,7,17,43}. They do not assume independent phases. Each candidate is checked by actual adjacent absolute differences to row 238, over all affected cones unless expressly limited below. Numerical interval collars stay within the certified final endpoint 310,248,343.

- Two-gap bank, at least one original half-gap ≥70: 3,716 adjacent sites and 2,299 admissible edits; no nonbinary cone. This overlaps the broader exact two-gap census reported later by Ramanujan.
- Three- through six-gap windows containing a selected original half-gap ≥85: 4,428 enumerated window occurrences, 23,534 complete changed endpoint-feasible histories, all actual affected cones binary. Window occurrences are counted by the literal loop below (not claimed unique if two large half-gaps select the same window).
- Beam bank on 129 cones ending at a true half-gap ≥90: suffix lengths 20,40,60, preserve all observations and the endpoint, order intermediate candidates by used length + column sum + 0.12×nonbinary entries, keep up to 100 states with at most 8 per cumulative length. Checked 364,226 viable intermediate branches and 7,114 final paths; no apex ≥2 on the selected cone. This is a heuristic beam, not an exhaustive suffix bank. The first two banks are exhaustive within their specified loops.

None of these exclusions certifies {17,43} on the whole tape. This is complementary finite negative evidence on different physical corridors, not a new lower bound or a genuine prime-counterexample. The next test needs longer paths with multiple coordinated residues or a different hard right column. Exact reproducer below (each code block independently executed; remove notify/store calls or define them as no-ops and replace text with console.log if running ordinary JS).

## 2-gap replay
```js

function primes(n){let c=new Uint8Array(n+1),a=[];for(let i=2;i<=n;i++)if(!c[i]){a.push(i);for(let j=i*i;j<=n;j+=i)c[j]=1}return a}
const small=primes(18000),guard=[3,5,7,17,43];
function segmented(a,b){let c=new Uint8Array(b-a+1);for(let p of small){if(p*p>b)break;for(let j=Math.max(p*p,Math.ceil(a/p)*p);j<=b;j+=p)c[j-a]=1}let ps=[];for(let i=Math.max(a,2);i<=b;i++)if(!c[i-a])ps.push(i);return ps}
const bucket=x=>32-Math.clz32(x-1),obs=(x,y)=>bucket(x)===bucket(y)&&((x^y)&1)===0;
function apex(g,i,h,j){let a=Math.max(0,i-238),b=Math.min(g.length,i+240),v=new Uint16Array(b-a);for(let k=a;k<b;k++)v[k-a]=k===i?h:k===i+1?j:g[k];for(let d=1;d<=238;d++){let max=0;for(let k=0;k<v.length-d;k++){v[k]=Math.abs(v[k]-v[k+1]);if(v[k]>max)max=v[k]}if(max<=1)return null;}for(let k=0;k<v.length-238;k++)if(v[k]>=2)return[a+k,v[k]];return null}
let tested=0,pairs=0,largest=0,hit=null;for(let lo=100000000;lo<310000000;lo+=2000000){let ps=segmented(lo-20000,lo+2020000),g=ps.slice(1).map((x,i)=>(x-ps[i])/2);for(let i=0;i<g.length-1;i++){if(ps[i]<lo||ps[i]>=lo+2000000||i<238||i+240>=g.length)continue;let a=g[i],b=g[i+1];largest=Math.max(largest,a,b);if(Math.max(a,b)<70)continue;pairs++;for(let h=1;h<a+b;h++){let j=a+b-h;if(h===a||!obs(h,a)||!obs(j,b)||guard.some(p=>(ps[i]+2*h)%p===0))continue;tested++;let v=apex(g,i,h,j);if(v){hit={start:ps[v[0]],offset:i-v[0],original:[a,b],change:[h,j],apex:v[1],newEndpoint:ps[i]+2*h,cone:g.slice(v[0],v[0]+239)};break}}if(hit)break}if(hit)break;if(lo%20000000===0)notify({lo,tested,pairs,largest})}text({tested,pairs,largest,hit});store("gilh",hit)

```

## 3–6 gap replay
```js

function primes(n){let c=new Uint8Array(n+1),a=[];for(let i=2;i<=n;i++)if(!c[i]){a.push(i);for(let j=i*i;j<=n;j+=i)c[j]=1}return a}
const small=primes(18000),guard=[3,5,7,17,43];
function segmented(a,b){let c=new Uint8Array(b-a+1);for(let p of small){if(p*p>b)break;for(let j=Math.max(p*p,Math.ceil(a/p)*p);j<=b;j+=p)c[j-a]=1}let ps=[];for(let i=Math.max(a,2);i<=b;i++)if(!c[i-a])ps.push(i);return ps}
const bucket=x=>32-Math.clz32(x-1),obs=(x,y)=>bucket(x)===bucket(y)&&((x^y)&1)===0;
function apex(g,i,w){let a=Math.max(0,i-238),b=Math.min(g.length,i+w.length+238),v=new Uint16Array(b-a);for(let k=a;k<b;k++)v[k-a]=k>=i&&k<i+w.length?w[k-i]:g[k];for(let d=1;d<=238;d++){let max=0;for(let k=0;k<v.length-d;k++){v[k]=Math.abs(v[k]-v[k+1]);if(v[k]>max)max=v[k]}if(max<=1)return null;}for(let k=0;k<v.length-238;k++)if(v[k]>=2)return[a+k,v[k]];return null}
let checked=0,windows=0,hit=null;for(let lo=100000000;lo<310000000;lo+=2000000){let ps=segmented(lo-20000,lo+2020000),g=ps.slice(1).map((x,i)=>(x-ps[i])/2);for(let i=238;i+245<g.length;i++){if(ps[i]<lo||ps[i]>=lo+2000000||g[i]<85)continue;for(let L of [3,4,5,6])for(let off=0;off<L;off++){let j=i-off;if(j<238)continue;let orig=g.slice(j,j+L);if(orig.some((v,k)=>v===Math.max(...orig)&&j+k<i))continue;windows++;let choices=orig.map(v=>{let a=[];for(let z=1;z<=2**bucket(v);z++)if(obs(z,v))a.push(z);return a}),sum=orig.reduce((a,b)=>a+b,0),loS=Array(L+1).fill(0),hiS=Array(L+1).fill(0),path=[];for(let k=L-1;k>=0;k--){loS[k]=loS[k+1]+choices[k][0];hiS[k]=hiS[k+1]+choices[k].at(-1)}function dfs(k,left,pos,changed){if(hit)return;if(k===L){if(!left&&changed){checked++;let v=apex(g,j,path);if(v)hit={start:ps[v[0]],offset:j-v[0],original:orig,change:path.slice(),apex:v[1],segmentStart:ps[j],segmentEnd:ps[j+L],cone:g.slice(v[0],v[0]+239)}}return}for(let z of choices[k]){let l=left-z,np=pos+2*z;if(l<loS[k+1]||l>hiS[k+1]||guard.some(p=>np%p===0))continue;path.push(z);dfs(k+1,l,np,changed||z!==orig[k]);path.pop();if(hit)return}}dfs(0,sum,ps[j],false);if(hit)break}if(hit)break}if(hit)break;if(lo%20000000===0)notify({lo,checked,windows})}text({checked,windows,hit});store("gilh2",hit)

```

## Beam replay
```js

const guards=[3,5,7,17,43],sm=[];{let c=new Uint8Array(18001);for(let i=2;i<=18000;i++)if(!c[i]){sm.push(i);for(let j=i*i;j<=18000;j+=i)c[j]=1}}
function seg(a,b){let c=new Uint8Array(b-a+1);for(let p of sm){if(p*p>b)break;for(let j=Math.max(p*p,Math.ceil(a/p)*p);j<=b;j+=p)c[j-a]=1}let ps=[];for(let i=a;i<=b;i++)if(!c[i-a])ps.push(i);return ps}
function col(c,x){let z=new Uint16Array(c.length+1);z[0]=x;for(let i=0;i<c.length;i++)z[i+1]=Math.abs(z[i]-c[i]);return z}
const ob=x=>32-Math.clz32(x-1);
function opts(x){let a=[];for(let j=1;j<=2**ob(x);j++)if((j&1)===(x&1)&&ob(j)===ob(x))a.push(j);return a}
let nr=0,branches=0,cones=0,hit=null;for(let lo=100000000;lo<310000000;lo+=2000000){let ps=seg(lo-20000,lo+2020000),g=ps.slice(1).map((x,i)=>(x-ps[i])/2);for(let i=238;i<g.length;i++){if(ps[i]<lo||ps[i]>=lo+2000000||g[i]<90)continue;cones++;for(let L of [20,40,60]){let j=i-L+1,start=i-238,orig=g.slice(j,i+1),sum=orig.reduce((a,b)=>a+b,0),choices=orig.map(opts),loS=Array(L+1).fill(0),hiS=Array(L+1).fill(0);for(let k=L-1;k>=0;k--){loS[k]=loS[k+1]+choices[k][0];hiS[k]=hiS[k+1]+choices[k].at(-1)}let base=new Uint16Array(0);for(let k=start;k<j;k++)base=col(base,g[k]);let bank=[{used:0,c:base,w:[],score:0}];for(let k=0;k<L-1;k++){let next=[];for(let t of bank)for(let v of choices[k]){let used=t.used+v,left=sum-used;if(left<loS[k+1]||left>hiS[k+1]||guards.some(p=>(ps[j]+2*used)%p===0))continue;let c=col(t.c,v);branches++;let s=0,nonbinary=0;for(let x of c){s+=x;if(x>1)nonbinary++}let score=used+s+.12*nonbinary;next.push({used,c,w:t.w.concat(v),score})}if(!next.length){bank=[];break}next.sort((a,b)=>a.score-b.score);let chosen=[],per=new Map,keys=new Set;for(let t of next){let key=t.used+":"+t.c.join(",");if(keys.has(key))continue;keys.add(key);let d=per.get(t.used)||0;if(d>=8)continue;per.set(t.used,d+1);chosen.push(t);if(chosen.length===100)break}bank=chosen}for(let t of bank){let v=sum-t.used;if(!choices[L-1].includes(v))continue;nr++;let c=col(t.c,v);if(c[238]>=2){hit={start:ps[start],offset:j-start,change:t.w.concat(v),original:orig,segmentStart:ps[j],segmentEnd:ps[i+1],apex:c[238],cone:g.slice(start,i+1)};break}}if(hit)break}if(hit)break}if(hit)break;if(lo%20000000===0)notify({lo,cones,branches,nr})}text({cones,branches,nr,hit});store("gilh3",hit)

```

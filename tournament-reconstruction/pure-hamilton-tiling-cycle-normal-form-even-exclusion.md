# Pure Hamilton tilings: no even strong core; odd cycle bank through 29

Call a tournament **pure** if for every directed Hamilton path, the positional reversal is an anti-automorphism. This is the pointwise form of the pure-tiling condition in [the palindromic SCC census](https://github.com/eliottcassidy2000/each-problem/commit/de81fe4034db3d22ccdea9ca2c9ebab05ae424f0). A directed Hamilton path in a pure tournament can therefore be rejected by finding a single oriented pair not respected by its reversal.

## Cycle rotations force a small bank

A strong tournament of size at least three has a directed Hamilton cycle: take a longest directed cycle. Any outside vertex that both wins and loses against this cycle can be inserted at a suitable edge. Otherwise outside vertices split into those dominating the cycle and those dominated by it. Strong connectivity forces both classes to be nonempty and an edge from the dominated to the dominating class. Insert that ordered pair at an edge of the cycle, again a contradiction.

Label the Hamilton cycle by Z/n in forward order. Its n breaks give Hamilton paths whose positional reversals would be the reflections i ↦ 2s−1−i. Composing consecutive reflections forces translation by two as a tournament automorphism. A tournament has no nonidentity involution: it would swap the endpoints of an arc. Thus if n is divisible by four the forced translation, which would have even order, is impossible. If n is odd, translation by two generates all translations. The only remaining candidates are circulants containing step 1: independently choose one step from each pair ±d, with 1 already chosen. The bank has 2^((n−3)/2) labeled members.

## All other even orders are impossible too

Let n=2m with odd m≥3. Write the cycle as A_i=2i, B_i=2i+1, with i modulo m. Translation by two acts by simultaneous shift of both indices. The reflection i ↦ −1−i exchanges the shores and sends a within-A step to its negative within B, while reversing arcs. Therefore both shores have the same circulant direction d∈{+1,−1}. Define D by A_i→B_j iff j−i∈D. The given cycle forces 0∈D and −1∉D. The scores on A and B are respectively (m−1)/2+|D| and (m−1)/2+m−|D|. They are distinct, so every anti-automorphism exchanges the shores.

Fix an omitted A vertex A_i. Traverse all other A vertices by step d, from A_(i+d) to A_(i−d). Then traverse all B vertices by step d, starting at B_j and ending at B_(j−d), and finish at A_i. To make the two cross edges legal we need j−i+d∈D and j−i−d∉D. There is such a j: a nonempty proper subset of Z/m cannot be invariant under the generator 2d. This Hamilton path has both endpoints on A, so its reversal cannot be an anti-automorphism. Size two is not strong. This excludes all even strong pure tournaments.

## Exact finite odd check

The reduced bank has 16,383 candidates at odd orders 3–29 (inclusive). The only successes are the unique directed 3-cycle and the two cycle-based presentations of the same regular five-carousel (both have H=15; equivalence follows by multiplication by 2 on the cyclic labels). All odd orders 7 through 29 fail. This leaves larger odd strong circulants open; the result does not classify all Hamilton counts. A separate unreduced symmetric-tiling replay also obtained pure-class counts 6 and 4 at orders nine and ten, matching the earlier SCC family.

~~~js
function cyclic(n){if(n%4===0)return {n,bank:0,good:[]};let odd=n%2,m=odd?n:n/2,h=(m-1)/2;let count=1<<(odd?h-1:h+m-2),good=[],all=(1<<n)-1,w=new Int32Array(n);
for(let mask=0;mask<count;mask++){let A=new Int32Array(n);function arc(i,j,v){if(v)A[i]|=1<<j;else A[j]|=1<<i}
function f(d){return odd&&d===1?1:mask>>(odd?d-2:d-1)&1} 
for(let i=0;i<m;i++)for(let d=1;d<=h;d++){let j=(i+d)%m; if(odd)arc(i,j,f(d));else{arc(2*i,2*j,f(d));arc(2*i+1,2*j+1,f(d));}}
if(!odd)for(let i=0;i<m;i++)for(let d=0;d<m;d++)arc(2*i,2*((i+d)%m)+1,d===0?1:d===m-1?0:mask>>(h+d-1)&1);
let H=0;function dfs(k,left){if(!left){for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(((A[w[i]]>>w[j])^(A[w[n-1-j]]>>w[n-1-i]))&1)return false;H++;return true}
let b=k?A[w[k-1]]&left:left;while(b){let x=b&-b;b^=x;w[k]=31-Math.clz32(x);if(!dfs(k+1,left^x))return false}return true}
if(dfs(0,all))good.push({mask,H,rows:[...A]});}
return {n,bank:count,good};}
for(let n=3;n<=29;n+=2)console.log(cyclic(n));
~~~

The next structural test is to find a short disturbance of the cycle order that fails reflection for every odd connection set beyond the carousel. This asks for a path witness, not an automorphism-group census.

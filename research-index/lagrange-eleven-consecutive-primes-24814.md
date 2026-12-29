# Eleven consecutive primes for the gap alphabet {2,4,8,14}

The run begins at **9,966,607,223** and ends at **9,966,607,283**. The eleven prime offsets are 0, 14, 18, 20, 24, 26, 30, 44, 48, 56, 60. Their ten gaps are 14, 4, 2, 4, 2, 4, 14, 4, 8, 4. The immediately preceding and following primes are 9966607129 and 9966607327, so neither end of this run extends within the alphabet (boundary gaps 94 and 44).

This raises the unconditional count of consecutive allowed gaps from the [nine-gap sieve witnesses](https://github.com/eliottcassidy2000/each-problem/commit/856af6367946afcb09f756777253881056ea953d) to at least ten. The [thirteen-gap upper bound](https://github.com/eliottcassidy2000/each-problem/commit/9577deda407e7cf29a5672fab5ba317d721a282d) and conditional sharpness remain separate. No claim of minimum start or unrestricted sharpness.

For every unmarked odd site in the 60-wide interval, the following (offset, divisor) pairs certify compositeness:
```
[[2,5],[4,3],[6,31],[8,7],[10,3],[12,5],[16,3],[22,3],[28,3],[32,5],[34,3],[36,7],[38,13],[40,3],[42,5],[46,3],[50,7],[52,3],[54,11],[58,3]]
```
An independent square-root certificate for all marked entries and both boundaries:
```javascript
const a=9966607223, marks=[0,14,18,20,24,26,30,44,48,56,60], want=[9966607129,9966607327];
function least(n){
 if(n%2===0) return 2;
 for(let d=3;d*d<=n;d+=2) if(n%d===0) return d;
 return 0;
}
const got=[];
for(let j=0;j<=60;j+=2) if(!least(a+j))got.push(j);
let s=a-2,t=a+62;
while(least(s))s-=2;
while(least(t))t+=2;
if(String(got)!==String(marks)||String([s,t])!==String(want))throw Error("replay");
```
The discovery search walked eleven-mark prime wheel patterns; the displayed certificate does not depend on the search or on probable-prime tests.
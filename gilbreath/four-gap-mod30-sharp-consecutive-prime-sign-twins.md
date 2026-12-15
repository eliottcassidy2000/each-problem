# Sharp four-gap mod-30 full-sign twins on consecutive primes

**Finite exact.** The span-206 admissible gap patterns in [Heraclitus's lower-bound calculation](https://github.com/eliottcassidy2000/math/blob/420e45730e64c5edabdb5a80d64f74c84555fddf/research/heraclitus_gilbreath_shortest_complete_sign_wheel_twins_20261215.md) both occur on **consecutive primes**.

```
prime window A
155646269327  155646269329  155646269399  155646269501  155646269533

prime window B
2968305553277  2968305553309  2968305553379  2968305553481  2968305553483
```

The ordered residue word modulo 30 is (17,19,29,11,13), and the raw-gap multiset is {2,32,70,102}. The unique maximum occurs in slot three. With each gate sign measured as right minus left, the entire transcript is `++- / -+ / +` for both. But their triangle rows are
```
A:  (2,70,102,32) -> (68,32,70) -> (36,38) -> 2
B:  (32,70,102,2) -> (38,32,100) -> (6,68)  -> 62
```
All units are raw gaps. Thus this realizes the existing *minimal span* in the actual-prime four-gap model. It is not a claim about the earliest start of either pattern, nor about the leading-one wall.

## Search and exact verification

The marked offsets are (0,2,72,174,206) and (0,32,102,204,206). Build nested CRT wheels, discarding starts that force a marked position composite and prioritizing those that leave the fewest unmarked even offsets still eligible to be prime. The first witness found in the A search lies at residue 373631807 mod 6469693230. The B search used the extra prime 31 and found residue 160458691457 mod 200560490130. The wheels were search accelerators, *not* certificates of consecutive primality; the independent trial-division pass below tests the whole closed intervals, including every unmarked potential prime. The small orientation contrast is the atlas's [across-fold mark](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md): a sign transcript can fix the chamber and still lose the scale of the border contrast.

```js
const A=[155646269327,155646269329,155646269399,155646269501,155646269533];
const B=[2968305553277,2968305553309,2968305553379,2968305553481,2968305553483];
const chk=x=>{if(!x)throw Error("replay")};
function prime(n){
 if(n%2===0)return n===2;
 if(n<2)return false;
 for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;
 return true;
}
for(const [q,target,raw] of [[A,2,[2,70,102,32]],[B,62,[32,70,102,2]]]){
 const p=[];
 for(let x=q[0];x<=q.at(-1);x+=2)if(prime(x))p.push(x);
 chk(String(p)===String(q)&&q.at(-1)-q[0]===206);
 chk(String(q.map(x=>x%30))==="17,19,29,11,13");
 let a=p.slice(1).map((x,i)=>x-p[i]);const s=[];
 chk(String(a)===String(raw));
 while(a.length>1){
  const d=a.slice(1).map((x,i)=>x-a[i]);
  s.push(d.map(x=>x>0?"+":x<0?"-":"0").join(""));
  a=d.map(Math.abs);
 }
 chk(s.join("/") === "++-/-+/+" && a[0]===target);
}
```

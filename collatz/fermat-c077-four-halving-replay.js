// node fermat-c077-four-halving-replay.js
const assert=require('node:assert/strict');
let tested=0;
for(const sig of [1,-1]){
 let m=3,counts=new Map([[1,[1,0]],[2,[1,0]]]);
 for(let r=1;r<=8;r++){
  const M=m*3, inv=(M+1)/2, invs=[1];
  for(let k=1;k<=4;k++)invs.push(invs[k-1]*inv%M);
  const nxt=new Map;
  for(const [x,[c,w]] of counts)for(let k=1;k<=4;k++){
   let y=((3*x+sig)*invs[k])%M,old=nxt.get(y)||[0,0];
   nxt.set(y,[old[0]+c,w+k]);
  }
  assert.equal(nxt.size,2*3**r);tested+=nxt.size;
  const h={},expected={};
  for(const [c,w] of nxt.values())if(c===1)h[w]=(h[w]||0)+1;
  for(let a=0;a<=1;a++)for(let b=0;b<=1;b++)for(let j=0;j<2**(r-1);j++){
    let w=r+2*a+b+3*j.toString(2).replace(/0/g,'').length;
    expected[w]=(expected[w]||0)+1;
  }
  assert.deepEqual(h,expected);
  assert.deepEqual(nxt.get((M-sig)%M),[1,r]);
  let max=0;while((13*max-sig)%M!==0)max++;
  assert.deepEqual(nxt.get(max),[1,4*r]);
  counts=nxt;m=M;
 }
}
assert.equal(tested,39360);console.log({tested});

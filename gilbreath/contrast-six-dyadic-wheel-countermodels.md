# Contrast six is not enough for a wheel-only depth-eight certificate

Enumerate length-nine gap words in {2,4,6,8,10} with adjacent differences at most six and ten cumulative offsets avoiding 2,3,5,7 from some start modulo 210. The depth-eight apex counts at 0,2,4,6 are 2113,1816,12,0. At depth four the analogous counts are 131,122,8,0. Replay: start from each of the 48 units p modulo 210, append each of the five allowed gaps if the new successive site is a unit and the contrast is at most six, deduplicate complete words, and apply adjacent absolute differences.

The twelve depth-eight exceptions (gap word, one witness start, cumulative offsets) are:
- (10,6,6,6,2,6,6,10,6); 121; (0,10,16,22,28,30,36,42,52,58)
- (10,6,6,6,2,6,10,6,6); 121; (0,10,16,22,28,30,36,46,52,58)
- (6,6,6,2,6,6,10,6,2); 131; (0,6,12,18,20,26,32,42,48,50)
- (6,6,6,2,6,10,6,6,2); 131; (0,6,12,18,20,26,36,42,48,50)
- (10,6,2,6,6,10,6,2,6); 13; (0,10,16,18,24,30,40,46,48,54)
- (10,6,2,6,10,6,6,2,6); 13; (0,10,16,18,24,34,40,46,48,54)
- (2,6,6,10,6,2,6,6,6); 149; (0,2,8,14,24,30,32,38,44,50)
- (2,6,10,6,6,2,6,6,6); 149; (0,2,8,18,24,30,32,38,44,50)
- (6,6,10,6,2,6,6,6,10); 151; (0,6,12,22,28,30,36,42,48,58)
- (6,10,6,6,2,6,6,6,10); 151; (0,6,16,22,28,30,36,42,48,58)
- (6,2,6,6,10,6,2,6,10); 143; (0,6,8,14,20,30,36,38,44,54)
- (6,2,6,10,6,6,2,6,10); 143; (0,6,8,14,24,30,36,38,44,54)

These are admissible prime tuples for every individual prime: the wheel verifies 2,3,5,7, and there are only ten offsets, fewer than every remaining prime. In particular, no larger ordinary wheel can remove any of the twelve shapes. Conditional on Dickson's linear-forms conjecture, each occurs infinitely often as a *consecutive* prime-gap word. To enforce consecutivity, for each missing integer position in the span prescribe a distinct prime divisor larger than the span. The CRT conditions cover the missing positions without hitting the ten marked offsets. Restricted to that progression the ten linear forms remain admissible: at primes dividing the modulus their residues are nonzero, and elsewhere the progression coefficient is invertible and the original tuple is admissible.

An exact sieve through 10^6 found no consecutive occurrence among these twelve words (starting prime >7), though some occur as nonconsecutive tuples. Thus the upper limit six on contrasts does not supply a proof from wheel conditions alone, and the conditional statement is about interior apices, not the leading column.
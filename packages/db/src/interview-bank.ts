/** Original stdin/stdout adaptations. The first two cases are public examples. */
export interface InterviewExercise {
  statement: string;
  input: string;
  output: string;
  constraints: string;
  reference: string;
  cases: [string, string][];
}

export const INTERVIEW_BANK: Record<string, InterviewExercise> = {
  "two-sum": {
    statement: "Find the two distinct positions whose values add to the target. Exactly one pair exists. Print the zero-based positions in ascending order.",
    input: "Line 1: n and target. Line 2: n space-separated integers.",
    output: "Two indices separated by a space.",
    constraints: "2–10⁵ integers; values and target fit in signed 32 bits.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n, target = map(int, lines[0].split())
seen = {}
for index, value in enumerate(map(int, lines[1].split())):
    if target - value in seen:
        print(seen[target - value], index)
        break
    seen[value] = index
`,
    cases: [
      ["4 9\n2 7 11 15\n", "0 1"],
      ["3 6\n3 2 4\n", "1 2"],
      ["2 6\n3 3\n", "0 1"],
      ["4 -4\n-9 1 5 8\n", "0 2"],
      ["4 0\n4 0 3 0\n", "1 3"],
      ["3 8\n-2 1 10\n", "0 2"],
    ],
  },
  "valid-parentheses": {
    statement: "Check whether the brackets close in the correct order and every opening bracket is matched.",
    input: "One line containing only ()[]{}. An empty line is valid.",
    output: "Print yes or no.",
    constraints: "0–10⁵ brackets.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
stack = []
pairs = {')': '(', ']': '[', '}': '{'}
for ch in lines[0]:
    if ch in pairs:
        if not stack or stack.pop() != pairs[ch]:
            print('no')
            break
    else:
        stack.append(ch)
else:
    print('no' if stack else 'yes')
`,
    cases: [
      ["([]){}\n", "yes"],
      ["([)]\n", "no"],
      ["]\n", "no"],
      ["(((\n", "no"],
      ["\n", "yes"],
      ["{[()()]}\n", "yes"],
    ],
  },
  "best-time-to-buy-and-sell-stock": {
    statement: "Buy one share and sell it on a later day. Find the largest possible profit, allowing no trade.",
    input: "Line 1: n. Line 2 contains n space-separated integers (blank for length zero).",
    output: "One integer, the maximum profit.",
    constraints: "1–10⁵ prices, each from 0 to 10⁶.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
prices = list(map(int, lines[0].split()))
low = prices[0]
profit = 0
for price in prices:
    low = min(low, price)
    profit = max(profit, price - low)
print(profit)
`,
    cases: [
      ["6\n7 1 5 3 6 4\n", "5"],
      ["4\n7 6 4 3\n", "0"],
      ["1\n3\n", "0"],
      ["4\n0 2 0 7\n", "7"],
      ["3\n5 5 5\n", "0"],
      ["4\n8 9 1 2\n", "1"],
    ],
  },
  "maximum-subarray": {
    statement: "Choose a nonempty contiguous segment with the greatest possible sum.",
    input: "Line 1: n. Line 2 contains n space-separated integers (blank for length zero).",
    output: "Print the greatest segment sum.",
    constraints: "1–10⁵ integers, each with absolute value at most 10⁴.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
values = list(map(int, lines[0].split()))
current = best = values[0]
for value in values[1:]:
    current = max(value, current + value)
    best = max(best, current)
print(best)
`,
    cases: [
      ["9\n-2 1 -3 4 -1 2 1 -5 4\n", "6"],
      ["3\n-8 -3 -6\n", "-3"],
      ["1\n7\n", "7"],
      ["3\n0 -3 0\n", "0"],
      ["3\n4 -1 4\n", "7"],
      ["4\n1 2 3 4\n", "10"],
    ],
  },
  "longest-substring-without-repeating-characters": {
    statement: "Find the length of the longest contiguous substring whose characters are all different.",
    input: "One line of ASCII letters, digits or spaces.",
    output: "Print the maximum length.",
    constraints: "0–10⁵ characters; letter case matters.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
start = best = 0
last = {}
for i, ch in enumerate(lines[0]):
    start = max(start, last.get(ch, -1) + 1)
    best = max(best, i - start + 1)
    last[ch] = i
print(best)
`,
    cases: [
      ["pwwkew\n", "3"],
      ["abba\n", "2"],
      ["aaaa\n", "1"],
      ["\n", "0"],
      ["a A1a\n", "4"],
      ["dvdf\n", "3"],
    ],
  },
  "trapping-rain-water": {
    statement: "Unit-width columns stand side by side. Find the total water held in the depressions after rain.",
    input: "Line 1: n. Line 2 contains n space-separated integers (blank for length zero).",
    output: "Print the total units of water.",
    constraints: "1–10⁵ heights, each at most 10⁵.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
h = list(map(int, lines[0].split()))
left, right = 0, len(h) - 1
low = high = water = 0
while left < right:
    if h[left] < h[right]:
        low = max(low, h[left])
        water += low - h[left]
        left += 1
    else:
        high = max(high, h[right])
        water += high - h[right]
        right -= 1
print(water)
`,
    cases: [
      ["5\n3 0 2 0 4\n", "7"],
      ["4\n0 1 0 2\n", "1"],
      ["1\n5\n", "0"],
      ["3\n3 2 1\n", "0"],
      ["4\n5 0 0 5\n", "10"],
      ["5\n2 0 1 0 2\n", "5"],
    ],
  },
  "container-with-most-water": {
    statement: "Choose two vertical walls at distinct array positions. Water area is their distance multiplied by the shorter height. Maximize that area.",
    input: "Line 1: n. Line 2 contains n space-separated integers (blank for length zero).",
    output: "Print the maximum area.",
    constraints: "2–10⁵ walls; heights are at most 10⁴.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
h = list(map(int, lines[0].split()))
left, right = 0, len(h)-1
area = 0
while left < right:
    area = max(area, (right-left) * min(h[left],h[right]))
    if h[left] <= h[right]:
        left += 1
    else:
        right -= 1
print(area)
`,
    cases: [
      ["9\n1 8 6 2 5 4 8 3 7\n", "49"],
      ["2\n1 1\n", "1"],
      ["3\n0 0 0\n", "0"],
      ["3\n3 9 3\n", "6"],
      ["5\n6 0 0 0 6\n", "24"],
      ["4\n1 2 4 3\n", "4"],
    ],
  },
  "product-of-array-except-self": {
    statement: "For each position, return the product of every other element. Use a linear-time approach without division.",
    input: "Line 1: n. Line 2 contains n space-separated integers (blank for length zero).",
    output: "One line of products in input order, separated by spaces.",
    constraints: "2–10⁵ elements; prefix, suffix and answer products fit signed 32 bits.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
a = list(map(int, lines[0].split()))
out = []
prefix = 1
for x in a:
    out.append(prefix)
    prefix *= x
suffix = 1
for i in reversed(range(len(a))):
    out[i] *= suffix
    suffix *= a[i]
print(*out)
`,
    cases: [
      ["4\n1 2 3 4\n", "24 12 8 6"],
      ["3\n2 0 4\n", "0 8 0"],
      ["3\n0 3 0\n", "0 0 0"],
      ["2\n-2 -3\n", "-3 -2"],
      ["3\n1 1 1\n", "1 1 1"],
      ["3\n-1 2 3\n", "6 -3 -2"],
    ],
  },
  "subarray-sum-equals-k": {
    statement: "Count nonempty contiguous segments whose sum equals the target.",
    input: "Line 1: n and target. Line 2: n space-separated integers.",
    output: "Print the number of matching segments.",
    constraints: "1–10⁵ integers; negatives and zeros are allowed.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n, target = map(int, lines[0].split())
counts = {0: 1}
total = answer = 0
for value in map(int, lines[1].split()):
    total += value
    answer += counts.get(total-target,0)
    counts[total] = counts.get(total,0)+1
print(answer)
`,
    cases: [
      ["3 2\n1 1 1\n", "2"],
      ["3 0\n0 0 0\n", "6"],
      ["4 0\n1 -1 1 -1\n", "4"],
      ["2 5\n1 2\n", "0"],
      ["1 -2\n-2\n", "1"],
      ["3 3\n1 2 3\n", "2"],
    ],
  },
  "merge-intervals": {
    statement: "Combine all overlapping closed intervals, including those sharing an endpoint. Return the resulting disjoint intervals in ascending order.",
    input: "Line 1: n. Read n lines containing start and end.",
    output: "One merged pair per line, smaller starts first.",
    constraints: "1–10⁵ intervals; start ≤ end.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
merged = []
for start,end in sorted(tuple(map(int,line.split())) for line in lines):
    if merged and start <= merged[-1][1]:
        merged[-1][1] = max(end, merged[-1][1])
    else:
        merged.append([start,end])
for pair in merged:
    print(*pair)
`,
    cases: [
      ["3\n1 3\n2 6\n8 10\n", "1 6\n8 10"],
      ["2\n4 5\n1 4\n", "1 5"],
      ["1\n0 0\n", "0 0"],
      ["3\n2 4\n1 9\n3 4\n", "1 9"],
      ["2\n5 5\n2 2\n", "2 2\n5 5"],
      ["3\n-4 -1\n-2 0\n0 3\n", "-4 3"],
    ],
  },
  "search-in-rotated-sorted-array": {
    statement: "A strictly increasing array was rotated at an unknown position. Locate the target using logarithmic search.",
    input: "Line 1: n and target. Line 2: n space-separated integers.",
    output: "Print its zero-based index, or -1 if absent.",
    constraints: "1–10⁵ distinct integers.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n, target = map(int, lines[0].split())
a = list(map(int,lines[1].split()))
lo, hi = 0, len(a)-1
while lo <= hi:
    mid = (lo+hi)//2
    if a[mid] == target:
        print(mid)
        break
    if a[lo] <= a[mid]:
        left = a[lo] <= target < a[mid]
    else:
        left = not (a[mid] < target <= a[hi])
    if left:
        hi = mid-1
    else:
        lo = mid+1
else:
    print(-1)
`,
    cases: [
      ["7 0\n4 5 6 7 0 1 2\n", "4"],
      ["7 3\n4 5 6 7 0 1 2\n", "-1"],
      ["1 1\n1\n", "0"],
      ["1 2\n1\n", "-1"],
      ["5 5\n1 2 3 4 5\n", "4"],
      ["5 4\n5 1 2 3 4\n", "4"],
    ],
  },
  "find-minimum-in-rotated-sorted-array": {
    statement: "Find the minimum of a strictly increasing array rotated zero or more places. Aim for logarithmic time.",
    input: "Line 1: n. Line 2 contains n space-separated integers (blank for length zero).",
    output: "Print the minimum value.",
    constraints: "1–10⁵ distinct integers.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
a = list(map(int,lines[0].split()))
lo, hi = 0, len(a)-1
while lo < hi:
    mid = (lo+hi)//2
    if a[mid] > a[hi]:
        lo = mid+1
    else:
        hi = mid
print(a[lo])
`,
    cases: [
      ["6\n4 5 6 1 2 3\n", "1"],
      ["3\n-2 0 5\n", "-2"],
      ["1\n6\n", "6"],
      ["2\n2 1\n", "1"],
      ["4\n0 1 -4 -2\n", "-4"],
      ["4\n9 2 3 5\n", "2"],
    ],
  },
  "median-of-two-sorted-arrays": {
    statement: "Find the median across two sorted arrays. For even length, average the two middle elements. Target logarithmic search time.",
    input: "Line 1: n and m. Lines 2 and 3 contain the respective sorted arrays (blank for length zero).",
    output: "Print the median with exactly one digit after the decimal point.",
    constraints: "Each array has at most 10⁵ integers; at least one is nonempty.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n, m = map(int, lines.pop(0).split())
a,b = [list(map(int,line.split())) if line!='empty' else [] for line in lines]
if len(a)>len(b):
    a,b=b,a
half=(len(a)+len(b)+1)//2
lo,hi=0,len(a)
while lo<=hi:
    i=(lo+hi)//2
    j=half-i
    al=a[i-1] if i else -float('inf')
    ar=a[i] if i<len(a) else float('inf')
    bl=b[j-1] if j else -float('inf')
    br=b[j] if j<len(b) else float('inf')
    if al>br:
        hi=i-1
    elif bl>ar:
        lo=i+1
    else:
        middle=max(al,bl)
        if (len(a)+len(b))%2==0:
            middle=(middle+min(ar,br))/2
        print(f'{middle:.1f}')
        break
`,
    cases: [
      ["2 1\n1 3\n2\n", "2.0"],
      ["2 2\n1 2\n3 4\n", "2.5"],
      ["0 2\n\n-5 -2\n", "-3.5"],
      ["1 0\n2\n\n", "2.0"],
      ["2 2\n0 0\n0 0\n", "0.0"],
      ["2 3\n-8 -3\n-2 10 12\n", "-2.0"],
    ],
  },
  "longest-consecutive-sequence": {
    statement: "Find the longest run of consecutive integer values that appear in the input, regardless of their positions. Duplicates count once.",
    input: "Line 1: n. Line 2 contains n space-separated integers (blank for length zero).",
    output: "Print the run length.",
    constraints: "0–10⁵ integers.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
a=set(map(int,lines[0].split())) if lines[0]!='empty' else set()
best=0
for start in a:
    if start-1 not in a:
        end=start
        while end+1 in a:
            end+=1
        best=max(best,end-start+1)
print(best)
`,
    cases: [
      ["6\n100 4 200 1 3 2\n", "4"],
      ["4\n1 2 2 3\n", "3"],
      ["0\n\n", "0"],
      ["4\n-2 0 -1 8\n", "3"],
      ["3\n3 3 3\n", "1"],
      ["3\n1 5 9\n", "1"],
    ],
  },
  "maximum-product-subarray": {
    statement: "Find the largest product of a nonempty contiguous segment.",
    input: "Line 1: n. Line 2 contains n space-separated integers (blank for length zero).",
    output: "Print the largest product.",
    constraints: "1–10⁵ values; segment products fit signed 32 bits.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
a=list(map(int,lines[0].split()))
small=large=answer=a[0]
for x in a[1:]:
    choices=(x,x*small,x*large)
    small,large=min(choices),max(choices)
    answer=max(answer,large)
print(answer)
`,
    cases: [
      ["4\n2 3 -2 4\n", "6"],
      ["3\n-2 0 -1\n", "0"],
      ["3\n-2 3 -4\n", "24"],
      ["1\n-9\n", "-9"],
      ["4\n0 2 0 3\n", "3"],
      ["3\n-1 -1 -1\n", "1"],
    ],
  },
  "coin-change": {
    statement: "Choose the fewest coins whose values total the amount. Each denomination can be used repeatedly.",
    input: "Line 1: n and amount. Line 2: n space-separated integers.",
    output: "Print the minimum count, or -1 if impossible.",
    constraints: "0 ≤ amount ≤ 10⁴; 1–20 denominations.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n, amount = map(int, lines[0].split())
coins=list(map(int,lines[1].split()))
dp=[0]+[amount+1]*amount
for value in range(1,amount+1):
    for coin in coins:
        if coin<=value:
            dp[value]=min(dp[value],dp[value-coin]+1)
print(dp[-1] if dp[-1]<=amount else -1)
`,
    cases: [
      ["3 11\n1 2 5\n", "3"],
      ["1 3\n2\n", "-1"],
      ["1 0\n5\n", "0"],
      ["3 6\n1 3 4\n", "2"],
      ["2 7\n7 9\n", "1"],
      ["2 8\n3 5\n", "2"],
    ],
  },
  "climbing-stairs": {
    statement: "Count the ordered ways to climb exactly n stairs when each move climbs one or two stairs.",
    input: "One integer n.",
    output: "Print the number of ways.",
    constraints: "1 ≤ n ≤ 45.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n=int(lines[0])
previous,current=1,1
for step in range(2,n+1):
    previous,current=current,previous+current
print(current)
`,
    cases: [
      ["2\n", "2"],
      ["3\n", "3"],
      ["1\n", "1"],
      ["5\n", "8"],
      ["10\n", "89"],
      ["45\n", "1836311903"],
    ],
  },
  "jump-game": {
    statement: "Starting at index zero, each value is the maximum distance of a forward jump. Determine whether you can reach the last index.",
    input: "Line 1: n. Line 2 contains n space-separated integers (blank for length zero).",
    output: "Print yes or no.",
    constraints: "1–10⁵ positions.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
reach=0
for i,jump in enumerate(map(int,lines[0].split())):
    if i>reach:
        print('no')
        break
    reach=max(reach,i+jump)
else:
    print('yes')
`,
    cases: [
      ["5\n2 3 1 1 4\n", "yes"],
      ["5\n3 2 1 0 4\n", "no"],
      ["1\n0\n", "yes"],
      ["2\n0 2\n", "no"],
      ["3\n2 0 0\n", "yes"],
      ["3\n1 0 1\n", "no"],
    ],
  },
  "valid-anagram": {
    statement: "Determine whether the letters of the first word can be rearranged to form the second, using each letter exactly once.",
    input: "Two lines, one lowercase word on each.",
    output: "Print yes or no.",
    constraints: "1–10⁵ letters per word.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
from collections import Counter
print('yes' if Counter(lines[0])==Counter(lines[1]) else 'no')
`,
    cases: [
      ["listen\nsilent\n", "yes"],
      ["rat\ncar\n", "no"],
      ["aa\na\n", "no"],
      ["a\na\n", "yes"],
      ["aba\naab\n", "yes"],
      ["abc\nabd\n", "no"],
    ],
  },
  "group-anagrams": {
    statement: "Group words that contain identical letter counts. Sort each group alphabetically, then sort the groups by their first word. Keep duplicates.",
    input: "Line 1: n. Line 2 contains n space-separated words (blank for length zero).",
    output: "Write one group per line, with single spaces between words.",
    constraints: "1–10⁴ nonempty words with up to 100 letters each.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
groups={}
for word in lines[0].split():
    signature=''.join(sorted(word))
    groups.setdefault(signature,[]).append(word)
for group in sorted(sorted(words) for words in groups.values()):
    print(*group)
`,
    cases: [
      ["6\ntea eat tan ate nat bat\n", "ate eat tea\nbat\nnat tan"],
      ["3\nx x y\n", "x x\ny"],
      ["1\nabc\n", "abc"],
      ["3\na aa aaa\n", "a\naa\naaa"],
      ["4\ncab abc foo ofo\n", "abc cab\nfoo ofo"],
      ["3\nza az aa\n", "aa\naz za"],
    ],
  },
  "longest-common-prefix": {
    statement: "Find the longest initial sequence of letters shared by every word.",
    input: "Line 1: n. Line 2 contains n space-separated words (blank for length zero).",
    output: "Print the prefix, or NONE for an empty prefix.",
    constraints: "1–200 nonempty words of up to 200 letters.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
words=lines[0].split()
first,last=min(words),max(words)
i=0
while i<min(len(first),len(last)) and first[i]==last[i]:
    i+=1
print(first[:i] or 'NONE')
`,
    cases: [
      ["3\nflower flow flight\n", "fl"],
      ["3\ndog race car\n", "NONE"],
      ["1\napple\n", "apple"],
      ["3\na aa aaa\n", "a"],
      ["2\nabc abc\n", "abc"],
      ["3\nroom roof root\n", "roo"],
    ],
  },
  "valid-palindrome": {
    statement: "Read the text in both directions after dropping non-alphanumeric characters and ignoring letter case. Decide whether the readings match.",
    input: "One line of printable ASCII text.",
    output: "Print yes or no.",
    constraints: "0–2×10⁵ characters.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
text=''.join(ch.lower() for ch in lines[0] if ch.isalnum())
print('yes' if text==text[::-1] else 'no')
`,
    cases: [
      ["A man, a plan, a canal: Panama\n", "yes"],
      ["race a car\n", "no"],
      ["...\n", "yes"],
      ["0P\n", "no"],
      ["No 'x' in Nixon\n", "yes"],
      ["\n", "yes"],
    ],
  },
  "meeting-rooms-ii": {
    statement: "Assign a room to each meeting with no overlapping meetings in one room. A room can be reused at the exact time its previous meeting ends. Find the minimum room count.",
    input: "Line 1: n. Read n lines containing start and end.",
    output: "Print the minimum room count.",
    constraints: "1–10⁵ meetings with integer times.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
events=[]
for line in lines:
    start,end=map(int,line.split())
    events.extend([(start,1),(end,-1)])
active=best=0
for _,change in sorted(events):
    active+=change
    best=max(active,best)
print(best)
`,
    cases: [
      ["3\n0 30\n5 10\n15 20\n", "2"],
      ["2\n1 2\n2 3\n", "1"],
      ["1\n2 6\n", "1"],
      ["3\n1 5\n1 5\n1 5\n", "3"],
      ["3\n4 9\n2 7\n5 6\n", "3"],
      ["3\n0 1\n3 4\n1 3\n", "1"],
    ],
  },
  "minimum-window-substring": {
    statement: "Find the shortest contiguous part of the first string containing all characters of the second with their required multiplicities. Choose the earliest start in a tie.",
    input: "Two lines: source string, then required characters. Letter case matters.",
    output: "Print the substring, or NONE if there is no match.",
    constraints: "1–10⁵ ASCII letters in each string.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
from collections import Counter
s,t=lines
need=Counter(t)
missing=len(t)
start=0
best=None
for end,ch in enumerate(s):
    if need[ch]>0:
        missing-=1
    need[ch]-=1
    while missing==0:
        if best is None or end-start+1<best[1]-best[0]:
            best=(start,end+1)
        old=s[start]
        start+=1
        need[old]+=1
        if need[old]>0:
            missing+=1
print(s[best[0]:best[1]] if best else 'NONE')
`,
    cases: [
      ["ADOBECODEBANC\nABC\n", "BANC"],
      ["a\naa\n", "NONE"],
      ["bba\na\n", "a"],
      ["AAAB\nAAB\n", "AAB"],
      ["abxba\nab\n", "ab"],
      ["aA\nA\n", "A"],
    ],
  },
  "kth-largest-element-in-an-array": {
    statement: "Find the kth largest value when duplicates each occupy a position.",
    input: "Line 1: n and k. Line 2: n space-separated integers.",
    output: "Print the kth largest value.",
    constraints: "1 ≤ k ≤ number of elements ≤ 10⁵.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
import heapq
n, k = map(int, lines[0].split())
print(heapq.nlargest(k,map(int,lines[1].split()))[-1])
`,
    cases: [
      ["6 2\n3 2 1 5 6 4\n", "5"],
      ["9 4\n3 2 3 1 2 4 5 5 6\n", "4"],
      ["1 1\n-2\n", "-2"],
      ["3 3\n3 0 -7\n", "-7"],
      ["3 2\n5 5 1\n", "5"],
      ["3 1\n0 7 6\n", "7"],
    ],
  },
  "kth-missing-positive-number": {
    statement: "Count upwards from one, skipping every value in the sorted input array. Return the kth number you encounter that is absent from the array.",
    input: "Line 1: n and k. Line 2: n space-separated integers.",
    output: "Print the kth missing positive integer.",
    constraints: "1–10⁵ elements; 1 ≤ k ≤ 10⁶.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n, k = map(int, lines[0].split())
a=list(map(int,lines[1].split()))
lo,hi=0,len(a)
while lo<hi:
    mid=(lo+hi)//2
    if a[mid]-mid-1<k:
        lo=mid+1
    else:
        hi=mid
print(k+lo)
`,
    cases: [
      ["5 5\n2 3 4 7 11\n", "9"],
      ["4 2\n1 2 3 4\n", "6"],
      ["1 1\n2\n", "1"],
      ["2 3\n9 10\n", "3"],
      ["2 1\n1 3\n", "2"],
      ["4 4\n1 3 5 7\n", "8"],
    ],
  },
  "decode-ways": {
    statement: "Split a string of digits into codes 1 through 26, with no leading zeros in any code. Count all valid splittings.",
    input: "One line of digits.",
    output: "Print the number of decodings.",
    constraints: "1–100 digits; the answer fits signed 32 bits.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
s=lines[0]
prev,current=1,int(s[0]!='0')
for i in range(1,len(s)):
    one=current if s[i]!='0' else 0
    two=prev if '10'<=s[i-1:i+1]<='26' else 0
    prev,current=current,one+two
print(current)
`,
    cases: [
      ["226\n", "3"],
      ["06\n", "0"],
      ["10\n", "1"],
      ["100\n", "0"],
      ["11106\n", "2"],
      ["27\n", "1"],
    ],
  },
  "first-unique-character-in-a-string": {
    statement: "Locate the first character whose total frequency in the whole string equals one.",
    input: "One line of lowercase letters.",
    output: "Print the zero-based index, or -1 if none exists.",
    constraints: "1–10⁵ letters.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
from collections import Counter
s=lines[0]
counts=Counter(s)
print(next((i for i,ch in enumerate(s) if counts[ch]==1),-1))
`,
    cases: [
      ["swiss\n", "1"],
      ["aabb\n", "-1"],
      ["x\n", "0"],
      ["aab\n", "2"],
      ["level\n", "2"],
      ["abcd\n", "0"],
    ],
  },
  "candy": {
    statement: "Give each child at least one candy. A child with a higher rating than an immediate neighbor must receive more candy than that neighbor. Minimize the total.",
    input: "Line 1: n. Line 2 contains n space-separated integers (blank for length zero).",
    output: "Print the minimum total candies.",
    constraints: "1–2×10⁴ children.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
ratings=list(map(int,lines[0].split()))
counts=[1]*len(ratings)
for i in range(1,len(ratings)):
    if ratings[i]>ratings[i-1]:
        counts[i]=counts[i-1]+1
for i in range(len(ratings)-2,-1,-1):
    if ratings[i]>ratings[i+1]:
        counts[i]=max(counts[i],counts[i+1]+1)
print(sum(counts))
`,
    cases: [
      ["3\n1 0 2\n", "5"],
      ["3\n1 2 2\n", "4"],
      ["1\n7\n", "1"],
      ["5\n5 4 3 2 1\n", "15"],
      ["5\n1 2 3 2 1\n", "9"],
      ["3\n4 4 4\n", "3"],
    ],
  },
  "3sum": {
    statement: "List every distinct triple of values summing to zero, using three different array positions. Sort each triple, then sort the triples lexicographically by numeric value.",
    input: "Line 1: n. Line 2 contains n space-separated integers (blank for length zero).",
    output: "One space-separated triple per line, or NONE if no triple exists.",
    constraints: "3–3000 integers; duplicates are allowed.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
n = int(lines.pop(0))
a=sorted(map(int,lines[0].split()))
found=False
for i,x in enumerate(a):
    if i and a[i-1]==x:
        continue
    left,right=i+1,len(a)-1
    while left<right:
        total=x+a[left]+a[right]
        if total<0:
            left+=1
        elif total>0:
            right-=1
        else:
            print(x,a[left],a[right])
            found=True
            low,high=a[left],a[right]
            while left<right and a[left]==low:
                left+=1
            while left<right and a[right]==high:
                right-=1
if not found:
    print('NONE')
`,
    cases: [
      ["6\n-1 0 1 2 -1 -4\n", "-1 -1 2\n-1 0 1"],
      ["3\n1 2 3\n", "NONE"],
      ["4\n0 0 0 0\n", "0 0 0"],
      ["5\n-2 0 1 1 2\n", "-2 0 2\n-2 1 1"],
      ["3\n-3 1 2\n", "-3 1 2"],
      ["3\n-4 -3 -2\n", "NONE"],
    ],
  },
  "longest-palindromic-substring": {
    statement: "Find the longest contiguous substring that reads identically in both directions. When multiple answers have the same length, return the leftmost.",
    input: "One line of letters or digits; matching is case-sensitive.",
    output: "Print the substring itself.",
    constraints: "1–1000 characters.",
    reference: `import sys
lines = sys.stdin.read().splitlines()
s=lines[0]
best=(0,1)
for center in range(len(s)):
    for left,right in [(center,center),(center,center+1)]:
        while left>=0 and right<len(s) and s[left]==s[right]:
            if right-left+1>best[1]-best[0]:
                best=(left,right+1)
            left-=1
            right+=1
print(s[best[0]:best[1]])
`,
    cases: [
      ["babad\n", "bab"],
      ["cbbd\n", "bb"],
      ["a\n", "a"],
      ["abcd\n", "a"],
      ["aaaa\n", "aaaa"],
      ["cabacx\n", "cabac"],
    ],
  },
};


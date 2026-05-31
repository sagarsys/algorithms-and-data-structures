/*
2. Add Two Numbers
You are given two non-empty linked lists representing two non-negative integers. 
The digits are stored in reverse order, and each of their nodes contains a single digit. 
Add the two numbers and return the sum as a linked list.
You may assume the two numbers do not contain any leading zero, except the number 0 itself.

Example 1:

Input: l1 = [2,4,3], l2 = [5,6,4]
Output: [7,0,8]
Explanation: 342 + 465 = 807.
Example 2:

Input: l1 = [0], l2 = [0]
Output: [0]
Example 3:

Input: l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]
Output: [8,9,9,9,0,0,0,1]

Constraints:

The number of nodes in each linked list is in the range [1, 100].
0 <= Node.val <= 9
It is guaranteed that the list represents a number that does not have leading zeros.
*/

/**
 * Definition for singly-linked list.
 * @param {number} val
 * @param {ListNode|null} next
 */
function ListNode(val, next) {
    this.val = (val === undefined ? 0 : val);
    this.next = (next === undefined ? null : next);
}

/** @param {number[]} values @returns {ListNode|null} */
function arrayToList(values) {
    const dummy = new ListNode();
    let tail = dummy;
    for (const val of values) {
        tail.next = new ListNode(val);
        tail = tail.next;
    }
    return dummy.next;
}

/** @param {ListNode|null} head @returns {number[]} */
function listToArray(head) {
    const values = [];
    while (head) {
        values.push(head.val);
        head = head.next;
    }
    return values;
}

/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function(l1, l2) {
    const dummyHead = new ListNode(0);
    let tail = dummyHead;
    let carry = 0;

    while (l1 || l2 || carry) {
        const digit1 = l1?.val || 0;
        const digit2 = l2?.val || 0;

        const sum = digit1 + digit2 + carry;
        carry = Math.floor(sum / 10);
        
        tail.next = new ListNode(sum % 10);
        tail = tail.next;

        if (l1) l1 = l1.next || null;
        if (l2) l2 = l2.next || null;
    }

    return dummyHead.next;
};

console.log(listToArray(addTwoNumbers(arrayToList([2, 4, 3]), arrayToList([5, 6, 4]))));
console.log(listToArray(addTwoNumbers(arrayToList([0]), arrayToList([0]))));
console.log(listToArray(addTwoNumbers(arrayToList([9, 9, 9, 9, 9, 9, 9]), arrayToList([9, 9, 9, 9]))));

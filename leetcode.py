# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, x):
#         self.val = x
#         self.next = None

class Solution:
    def detectCycle(self, head: Optional[ListNode]) -> Optional[ListNode]:
        
        start = head
        dict_pos = {}
        #int_curr = 0
        while start:
            print(start.val)
            if(dict_pos.get(start.val)):
                return dict_pos[start.val]
            if start.val:
                dict_pos[start.val] = start
            
            start = start.next

            #int_curr +=1
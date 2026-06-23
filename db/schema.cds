using { cuid, managed } from '@sap/cds/common';

namespace my.aiagent;

entity Conversations : cuid, managed {
  userInput  : String(1000);
  aiResponse : String(4000);
  sessionId  : String(100);
}
using { my.aiagent as my } from '../db/schema';

service AIService {
  @readonly
  entity Conversations as projection on my.Conversations;

  action chat(input: String) returns String;
}
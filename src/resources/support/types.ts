/**
 * Types for the Moov support API.
 * Auto-generated to mirror moov-go's `support` package.
 */

export interface Ticket {
  ticketID: string;
  accountID: string;
  subject: string;
  status: string;
  category?: string;
  createdOn: string;
  updatedOn: string;
}

export interface CreateTicketRequest {
  subject: string;
  message: string;
  category?: string;
}

export interface UpdateTicketRequest {
  status?: string;
  message?: string;
}

export interface Message {
  messageID: string;
  ticketID: string;
  body: string;
  author?: string;
  createdOn: string;
}

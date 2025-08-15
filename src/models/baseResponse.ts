export interface BaseResponse<T> {
  responseCode: number;
  responseMessage: string;
  data: any;
}

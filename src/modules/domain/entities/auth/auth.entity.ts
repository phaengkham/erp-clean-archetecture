export class AuthEntity {
  constructor(
    private id: number,
    private username: string,
    private email: string,
    private tel: string,
    private create_at: string,
    private update_at: string,
    private deleted_at: string | null,
    private access_token: string,
  ){}
  getId(): number {
    return this.id;
  }
  getUsername(): string {
    return this.username;
  }
  getEmail(): string {
    return this.email;
  }
  getTel(): string {
    return this.tel;
  }
  getCreateAt(): string {
    return this.create_at;
  }
  getUpdateAt(): string {
    return this.update_at;
  }
  getDeletedAt(): string | null {
    return this.deleted_at;
  }
  getAccessToken(): string {
    return this.access_token;
  }
  isDeleted(): boolean {
    return this.deleted_at !== null;
  }
}

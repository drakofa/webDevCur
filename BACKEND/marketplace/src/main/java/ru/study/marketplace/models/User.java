package ru.study.marketplace.models;

import jakarta.persistence.*;
import lombok.*;


@Entity
@Table(name = "users")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class User
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String login;
    private String password;
    private String phone;
    private String nickname;
    private String email;
    private String address;

    @ManyToOne
    @JoinColumn(name = "role_id")
    private Role role;
}
